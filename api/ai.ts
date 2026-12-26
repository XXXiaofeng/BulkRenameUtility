const DEFAULT_BASE_URL = "https://api.groq.com/openai/v1"
const DEFAULT_MODEL = "openai/gpt-oss-120b"
const DEFAULT_FALLBACK_BASE_URL = "https://api.deepseek.com"
const DEFAULT_FALLBACK_MODEL = "deepseek-flash"
const DEFAULT_PRIMARY_TIMEOUT_MS = 15_000

const MAX_BODY_BYTES = 128 * 1024 // 128 KB
const MAX_PROMPT_LENGTH = 2000
const MAX_FILENAME_LENGTH = 300
const MAX_CATEGORY_LENGTH = 120

const DEFAULT_RATE_LIMIT_PER_MINUTE = 20
const DEFAULT_RATE_LIMIT_PER_HOUR = 120
const MAX_TRACKED_IPS = 2000

type AIAction =
  | "rename"
  | "classify_direct"
  | "classify_discover"
  | "classify_unify"
  | "classify_assign"

interface RenamePayload {
  action: "rename"
  userInput: string
  fileNames: string[]
  stream?: boolean
}

interface ClassifyDirectPayload {
  action: "classify_direct"
  userPrompt: string
  fileNames: string[]
  stream?: boolean
}

interface ClassifyDiscoverPayload {
  action: "classify_discover"
  userPrompt: string
  fileNames: string[]
  stream?: boolean
}

interface ClassifyUnifyPayload {
  action: "classify_unify"
  userPrompt: string
  categories: string[]
  stream?: boolean
}

interface ClassifyAssignPayload {
  action: "classify_assign"
  schemaCategories: string[]
  fileNames: string[]
  stream?: boolean
}

type AIRequestPayload =
  | RenamePayload
  | ClassifyDirectPayload
  | ClassifyDiscoverPayload
  | ClassifyUnifyPayload
  | ClassifyAssignPayload

interface BuiltPrompt {
  prompt: string
  maxTokens: number
  stream: boolean
}

interface RateBucket {
  minuteTimestamps: number[]
  hourTimestamps: number[]
}

/**
 * In-instance sliding-window rate limiter (defense-in-depth for Serverless Functions).
 * For strict global rate limiting across instances, pair with Vercel Firewall or Redis.
 */
const rateLimitStore = new Map<string, RateBucket>()

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim()
    if (first) return first
  }
  const realIp = request.headers.get("x-real-ip")?.trim()
  if (realIp) return realIp
  return "unknown"
}

function checkRateLimit(clientIp: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now()
  const oneMinuteAgo = now - 60_000
  const oneHourAgo = now - 3_600_000

  const perMinuteLimit = parsePositiveInt(
    process.env.AI_RATE_LIMIT_PER_MINUTE,
    DEFAULT_RATE_LIMIT_PER_MINUTE
  )
  const perHourLimit = parsePositiveInt(
    process.env.AI_RATE_LIMIT_PER_HOUR,
    DEFAULT_RATE_LIMIT_PER_HOUR
  )

  if (rateLimitStore.size > MAX_TRACKED_IPS) {
    for (const [ip, bucket] of rateLimitStore.entries()) {
      const freshHour = bucket.hourTimestamps.filter((ts) => ts > oneHourAgo)
      if (freshHour.length === 0) {
        rateLimitStore.delete(ip)
      } else {
        bucket.hourTimestamps = freshHour
        bucket.minuteTimestamps = bucket.minuteTimestamps.filter((ts) => ts > oneMinuteAgo)
      }
    }
    if (rateLimitStore.size > MAX_TRACKED_IPS) {
      const oldestKey = rateLimitStore.keys().next().value
      if (oldestKey) rateLimitStore.delete(oldestKey)
    }
  }

  const bucket = rateLimitStore.get(clientIp) ?? {
    minuteTimestamps: [],
    hourTimestamps: [],
  }

  bucket.minuteTimestamps = bucket.minuteTimestamps.filter((ts) => ts > oneMinuteAgo)
  bucket.hourTimestamps = bucket.hourTimestamps.filter((ts) => ts > oneHourAgo)

  if (bucket.minuteTimestamps.length >= perMinuteLimit) {
    const oldest = bucket.minuteTimestamps[0] ?? now
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + 60_000 - now) / 1000))
    rateLimitStore.set(clientIp, bucket)
    return { allowed: false, retryAfterSeconds }
  }

  if (bucket.hourTimestamps.length >= perHourLimit) {
    const oldest = bucket.hourTimestamps[0] ?? now
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + 3_600_000 - now) / 1000))
    rateLimitStore.set(clientIp, bucket)
    return { allowed: false, retryAfterSeconds }
  }

  bucket.minuteTimestamps.push(now)
  bucket.hourTimestamps.push(now)
  rateLimitStore.set(clientIp, bucket)
  return { allowed: true }
}

function getAllowedOrigins(): Set<string> {
  const configured = process.env.AI_ALLOWED_ORIGINS || ""
  const origins = configured
    .split(",")
    .map((item) => item.trim().replace(/\/+$/, ""))
    .filter(Boolean)
  return new Set(origins)
}

function isLocalHostname(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1"
}

function normalizeHost(rawHost: string | null): string | null {
  if (!rawHost) return null
  const first = rawHost.split(",")[0]?.trim().toLowerCase()
  return first || null
}

function validateOrigin(request: Request): { allowed: boolean; corsOrigin: string | null } {
  const originHeader = request.headers.get("origin")?.trim() || null
  const refererHeader = request.headers.get("referer")?.trim() || null
  const requestHost =
    normalizeHost(request.headers.get("x-forwarded-host")) ||
    normalizeHost(request.headers.get("host"))
  const allowedOrigins = getAllowedOrigins()

  const candidate = originHeader || refererHeader
  if (!candidate) {
    // Reject direct cross-origin / unattributed script requests to prevent open-relay abuse
    return { allowed: false, corsOrigin: null }
  }

  let parsedUrl: URL
  try {
    parsedUrl = new URL(candidate)
  } catch {
    return { allowed: false, corsOrigin: null }
  }

  const normalizedOrigin = parsedUrl.origin.replace(/\/+$/, "")
  const candidateHost = parsedUrl.host.toLowerCase()
  const candidateHostname = parsedUrl.hostname.toLowerCase()
  const requestHostname = requestHost ? requestHost.split(":")[0] : null

  const isSameHost = Boolean(requestHost && candidateHost === requestHost)
  const isWhitelisted = allowedOrigins.has(normalizedOrigin)
  const isLocalDev = Boolean(
    requestHostname && isLocalHostname(requestHostname) && isLocalHostname(candidateHostname)
  )

  if (isSameHost || isWhitelisted || isLocalDev) {
    return { allowed: true, corsOrigin: originHeader ? normalizedOrigin : null }
  }

  return { allowed: false, corsOrigin: null }
}

function buildSecurityHeaders(corsOrigin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    Vary: "Origin",
  }
  if (corsOrigin) {
    headers["Access-Control-Allow-Origin"] = corsOrigin
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    headers["Access-Control-Allow-Headers"] = "Content-Type"
  }
  return headers
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsOrigin: string | null,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...buildSecurityHeaders(corsOrigin),
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  })
}

function validateNonEmptyString(
  value: unknown,
  fieldName: string,
  maxLength: number
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof value !== "string") {
    return { ok: false, error: `${fieldName} must be a string` }
  }
  const trimmed = value.trim()
  if (!trimmed) {
    return { ok: false, error: `${fieldName} must not be empty` }
  }
  if (trimmed.length > maxLength) {
    return { ok: false, error: `${fieldName} exceeds max length of ${maxLength}` }
  }
  return { ok: true, value: trimmed }
}

function validateStringArray(
  value: unknown,
  fieldName: string,
  maxItems: number,
  maxItemLength: number
): { ok: true; value: string[] } | { ok: false; error: string } {
  if (!Array.isArray(value) || value.length === 0) {
    return { ok: false, error: `${fieldName} must be a non-empty array` }
  }
  if (value.length > maxItems) {
    return { ok: false, error: `${fieldName} exceeds max items of ${maxItems}` }
  }
  const sanitized: string[] = []
  for (const item of value) {
    if (typeof item !== "string") {
      return { ok: false, error: `All items in ${fieldName} must be strings` }
    }
    const trimmed = item.trim()
    if (!trimmed) {
      return { ok: false, error: `Items in ${fieldName} must not be empty` }
    }
    if (trimmed.length > maxItemLength) {
      return {
        ok: false,
        error: `An item in ${fieldName} exceeds max length of ${maxItemLength}`,
      }
    }
    sanitized.push(trimmed)
  }
  return { ok: true, value: sanitized }
}

function buildPromptFromPayload(
  raw: unknown
): { ok: true; data: BuiltPrompt } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Request body must be a JSON object" }
  }

  const payload = raw as Partial<AIRequestPayload>
  const action = payload.action as AIAction | undefined
  const stream = payload.stream !== false

  switch (action) {
    case "rename": {
      const userInput = validateNonEmptyString(
        (payload as Partial<RenamePayload>).userInput,
        "userInput",
        MAX_PROMPT_LENGTH
      )
      if (!userInput.ok) return userInput

      const fileNames = validateStringArray(
        (payload as Partial<RenamePayload>).fileNames,
        "fileNames",
        100,
        MAX_FILENAME_LENGTH
      )
      if (!fileNames.ok) return fileNames

      const prompt = `Rename files according to the following rules:
Rule: ${userInput.value}
Files: ${JSON.stringify(fileNames.value)}
Requirements:
- Return JSON format: {"old_filename":"new_filename"}
- Filenames must be system-compatible
- No special characters or spaces
- No duplicate names`

      return { ok: true, data: { prompt, maxTokens: 8192, stream } }
    }

    case "classify_direct": {
      const userPrompt = validateNonEmptyString(
        (payload as Partial<ClassifyDirectPayload>).userPrompt,
        "userPrompt",
        MAX_PROMPT_LENGTH
      )
      if (!userPrompt.ok) return userPrompt

      const fileNames = validateStringArray(
        (payload as Partial<ClassifyDirectPayload>).fileNames,
        "fileNames",
        100,
        MAX_FILENAME_LENGTH
      )
      if (!fileNames.ok) return fileNames

      const prompt = `You are a professional file organization assistant. The user has the following files that need to be classified:

File list:
${fileNames.value.map((name, index) => `${index + 1}. ${name}`).join("\n")}

User requirement: ${userPrompt.value}

Please return a classification plan in the following JSON format:
{
  "categories": {
    "FolderName1": {
      "files": ["filename1.ext", "filename2.ext"],
      "description": "Brief description of this category"
    },
    "FolderName2": {
      "files": ["filename3.ext"],
      "description": "Brief description of this category"
    }
  }
}

Requirements:
1. Folder names must comply with system naming rules (no special characters like <>:"/\\|?*)
2. Each file MUST be assigned to exactly one folder
3. Folder names should be clear and descriptive
4. Use English for folder names
5. Provide a brief description for each category
6. Return ONLY the JSON object, no additional text

Example response:
{
  "categories": {
    "Images": {
      "files": ["photo1.jpg", "screenshot.png"],
      "description": "Image and photo files"
    },
    "Documents": {
      "files": ["report.pdf", "notes.txt"],
      "description": "Text documents and PDFs"
    },
    "Others": {
      "files": ["data.csv"],
      "description": "Other file types"
    }
  }
}`

      return { ok: true, data: { prompt, maxTokens: 8192, stream } }
    }

    case "classify_discover": {
      const userPrompt = validateNonEmptyString(
        (payload as Partial<ClassifyDiscoverPayload>).userPrompt,
        "userPrompt",
        MAX_PROMPT_LENGTH
      )
      if (!userPrompt.ok) return userPrompt

      const fileNames = validateStringArray(
        (payload as Partial<ClassifyDiscoverPayload>).fileNames,
        "fileNames",
        350,
        MAX_FILENAME_LENGTH
      )
      if (!fileNames.ok) return fileNames

      const sample = fileNames.value.slice(0, 50)
      const remaining = Math.max(0, fileNames.value.length - sample.length)

      const prompt = `Analyze these files and list ONLY the potential category names needed to organize them based on this requirement: "${userPrompt.value}".
File sample:
${sample.join("\n")}
${remaining > 0 ? `... and ${remaining} more.` : ""}

Rules:
1. Return purely a JSON list of strings: ["Category A", "Category B"]
2. Do not explain.
3. English category names.`

      return { ok: true, data: { prompt, maxTokens: 4096, stream } }
    }

    case "classify_unify": {
      const userPrompt = validateNonEmptyString(
        (payload as Partial<ClassifyUnifyPayload>).userPrompt,
        "userPrompt",
        MAX_PROMPT_LENGTH
      )
      if (!userPrompt.ok) return userPrompt

      const categories = validateStringArray(
        (payload as Partial<ClassifyUnifyPayload>).categories,
        "categories",
        300,
        MAX_CATEGORY_LENGTH
      )
      if (!categories.ok) return categories

      const prompt = `You are the architect of a file organization system.
User requirement: "${userPrompt.value}"
Collected potential categories from scan: ${JSON.stringify(categories.value)}

Task: Merge, refine, and deduplicate these into a Master Classification Schema.
Return JSON:
{
  "categories": {
    "FolderName": { "description": "short desc" }
  }
}`

      return { ok: true, data: { prompt, maxTokens: 4096, stream } }
    }

    case "classify_assign": {
      const schemaCategories = validateStringArray(
        (payload as Partial<ClassifyAssignPayload>).schemaCategories,
        "schemaCategories",
        150,
        MAX_CATEGORY_LENGTH
      )
      if (!schemaCategories.ok) return schemaCategories

      const fileNames = validateStringArray(
        (payload as Partial<ClassifyAssignPayload>).fileNames,
        "fileNames",
        100,
        MAX_FILENAME_LENGTH
      )
      if (!fileNames.ok) return fileNames

      const prompt = `Assign these files EXACTLY into the provided Master Schema.
Master Schema: ${JSON.stringify(schemaCategories.value)}
Files to assign:
${fileNames.value.join("\n")}

Rules:
1. Every file must be assigned.
2. Use EXACT category names from the Master Schema.
3. Return JSON: { "fileAssignments": { "filename1": "CategoryName" } }`

      return { ok: true, data: { prompt, maxTokens: 8192, stream } }
    }

    default:
      return { ok: false, error: "Unsupported or missing action" }
  }
}

interface UpstreamChannel {
  role: "primary" | "fallback"
  apiKey: string
  baseURL: string
  model: string
}

function getHostLabel(baseURL: string): string {
  try {
    return new URL(baseURL).hostname.toLowerCase()
  } catch {
    return "invalid-host"
  }
}

function resolveUpstreamChannels(): UpstreamChannel[] {
  const channels: UpstreamChannel[] = []

  const primaryKey = (process.env.AI_API_KEY || process.env.API_KEY || "").trim()
  if (primaryKey) {
    channels.push({
      role: "primary",
      apiKey: primaryKey,
      baseURL: (process.env.AI_API_BASE_URL || DEFAULT_BASE_URL).trim().replace(/\/+$/, ""),
      model: (process.env.AI_MODEL || DEFAULT_MODEL).trim() || DEFAULT_MODEL,
    })
  }

  const fallbackKey = (process.env.AI_FALLBACK_API_KEY || "").trim()
  if (fallbackKey) {
    channels.push({
      role: "fallback",
      apiKey: fallbackKey,
      baseURL: (process.env.AI_FALLBACK_BASE_URL || DEFAULT_FALLBACK_BASE_URL)
        .trim()
        .replace(/\/+$/, ""),
      model:
        (process.env.AI_FALLBACK_MODEL || DEFAULT_FALLBACK_MODEL).trim() || DEFAULT_FALLBACK_MODEL,
    })
  }

  return channels
}

function shouldDisableThinking(baseURL: string, model: string): boolean {
  const flag = (process.env.AI_DISABLE_THINKING || "").trim().toLowerCase()
  if (flag === "false" || flag === "0") return false
  const host = getHostLabel(baseURL)
  if (host === "api.groq.com" || host.endsWith(".groq.com")) return false
  return (
    host === "api.deepseek.com" ||
    host.endsWith(".deepseek.com") ||
    host === "open.bigmodel.cn" ||
    host.endsWith(".bigmodel.cn") ||
    /^(deepseek|glm)/i.test(model)
  )
}

function sanitizeErrorPreview(raw: string, channels: UpstreamChannel[]): string {
  let sanitized = raw.slice(0, 300)
  for (const ch of channels) {
    if (ch.apiKey) sanitized = sanitized.replaceAll(ch.apiKey, "[REDACTED]")
  }
  return sanitized.replace(
    /\b(sk-[A-Za-z0-9_-]{8,}|gsk_[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{16,})\b/g,
    "[REDACTED]"
  )
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || status === 404 || status >= 500
}

export async function OPTIONS(request: Request): Promise<Response> {
  const { allowed, corsOrigin } = validateOrigin(request)
  if (!allowed) {
    return jsonResponse({ error: "Forbidden origin" }, 403, null)
  }
  return new Response(null, {
    status: 204,
    headers: buildSecurityHeaders(corsOrigin),
  })
}

export async function POST(request: Request): Promise<Response> {
  const { allowed: originAllowed, corsOrigin } = validateOrigin(request)
  if (!originAllowed) {
    return jsonResponse({ error: "Forbidden origin" }, 403, null)
  }

  const contentType = request.headers.get("content-type") || ""
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ error: "Content-Type must be application/json" }, 415, corsOrigin)
  }

  const contentLengthHeader = request.headers.get("content-length")
  if (contentLengthHeader) {
    const contentLength = Number.parseInt(contentLengthHeader, 10)
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "Request body too large" }, 413, corsOrigin)
    }
  }

  const clientIp = getClientIp(request)
  const rateCheck = checkRateLimit(clientIp)
  if (!rateCheck.allowed) {
    return jsonResponse(
      { error: "Too many AI requests. Please try again shortly." },
      429,
      corsOrigin,
      { "Retry-After": String(rateCheck.retryAfterSeconds ?? 60) }
    )
  }

  let rawBodyText: string
  try {
    rawBodyText = await request.text()
  } catch {
    return jsonResponse({ error: "Failed to read request body" }, 400, corsOrigin)
  }

  if (Buffer.byteLength(rawBodyText, "utf8") > MAX_BODY_BYTES) {
    return jsonResponse({ error: "Request body too large" }, 413, corsOrigin)
  }

  let parsedBody: unknown
  try {
    parsedBody = JSON.parse(rawBodyText)
  } catch {
    return jsonResponse({ error: "Invalid JSON payload" }, 400, corsOrigin)
  }

  const built = buildPromptFromPayload(parsedBody)
  if (!built.ok) {
    return jsonResponse({ error: built.error }, 400, corsOrigin)
  }

  const channels = resolveUpstreamChannels()
  if (channels.length === 0) {
    console.error(
      "[AI Proxy] Missing server AI_API_KEY / API_KEY / AI_FALLBACK_API_KEY environment variable"
    )
    return jsonResponse(
      { error: "AI service is not configured on the server" },
      503,
      corsOrigin
    )
  }

  const primaryTimeoutMs = parsePositiveInt(
    process.env.AI_PRIMARY_TIMEOUT_MS,
    DEFAULT_PRIMARY_TIMEOUT_MS
  )

  for (let i = 0; i < channels.length; i++) {
    const channel = channels[i]
    const hasFallback = i < channels.length - 1
    const host = getHostLabel(channel.baseURL)
    const startedAt = Date.now()

    if (request.signal.aborted) {
      return new Response(null, { status: 499, headers: buildSecurityHeaders(corsOrigin) })
    }

    const requestBody: Record<string, unknown> = {
      model: channel.model,
      messages: [{ role: "user", content: built.data.prompt }],
      temperature: 0.7,
      max_tokens: built.data.maxTokens,
      stream: built.data.stream,
    }
    if (shouldDisableThinking(channel.baseURL, channel.model)) {
      requestBody.thinking = { type: "disabled" }
    }

    const controller = hasFallback ? new AbortController() : null
    let timedOut = false
    let timeoutId: ReturnType<typeof setTimeout> | null = null
    const onClientAbort = () => controller?.abort()

    if (controller) {
      request.signal.addEventListener("abort", onClientAbort, { once: true })
      timeoutId = setTimeout(() => {
        timedOut = true
        controller.abort()
      }, primaryTimeoutMs)
    }

    try {
      const upstreamResponse = await fetch(`${channel.baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${channel.apiKey}`,
          Accept: built.data.stream ? "text/event-stream" : "application/json",
        },
        body: JSON.stringify(requestBody),
        signal: controller ? controller.signal : request.signal,
      })

      if (timeoutId) {
        clearTimeout(timeoutId)
        timeoutId = null
      }

      const durationMs = Date.now() - startedAt

      if (!upstreamResponse.ok) {
        request.signal.removeEventListener("abort", onClientAbort)
        const rawErrorPreview = await upstreamResponse.text()
        const sanitizedPreview = sanitizeErrorPreview(rawErrorPreview, channels)

        if (hasFallback && isRetryableStatus(upstreamResponse.status)) {
          console.warn(
            `[AI Proxy] Failover: role=${channel.role} host=${host} model=${channel.model} status=${upstreamResponse.status} durationMs=${durationMs} -> switching to fallback`
          )
          continue
        }

        console.error(
          `[AI Proxy] Upstream error: role=${channel.role} host=${host} model=${channel.model} status=${upstreamResponse.status} durationMs=${durationMs} preview=${sanitizedPreview}`
        )

        if (upstreamResponse.status === 429) {
          return jsonResponse(
            { error: "AI service is busy. Please try again later." },
            429,
            corsOrigin
          )
        }
        if (upstreamResponse.status === 401 || upstreamResponse.status === 403) {
          return jsonResponse(
            { error: "AI service authentication error on server." },
            502,
            corsOrigin
          )
        }
        return jsonResponse(
          { error: "AI service request failed. Please try again later." },
          502,
          corsOrigin
        )
      }

      if (!built.data.stream) {
        const data = await upstreamResponse.text()
        request.signal.removeEventListener("abort", onClientAbort)
        console.info(
          `[AI Proxy] Success: role=${channel.role} host=${host} model=${channel.model} status=200 durationMs=${durationMs}`
        )
        return new Response(data, {
          status: 200,
          headers: {
            ...buildSecurityHeaders(corsOrigin),
            "Content-Type": "application/json; charset=utf-8",
          },
        })
      }

      if (!upstreamResponse.body) {
        request.signal.removeEventListener("abort", onClientAbort)
        if (hasFallback) {
          console.warn(
            `[AI Proxy] Failover: role=${channel.role} host=${host} model=${channel.model} status=empty_stream durationMs=${durationMs} -> switching to fallback`
          )
          continue
        }
        return jsonResponse({ error: "Empty response stream from AI service" }, 502, corsOrigin)
      }

      console.info(
        `[AI Proxy] Success: role=${channel.role} host=${host} model=${channel.model} status=200 durationMs=${durationMs}`
      )
      return new Response(upstreamResponse.body, {
        status: 200,
        headers: {
          ...buildSecurityHeaders(corsOrigin),
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          "X-Accel-Buffering": "no",
        },
      })
    } catch (error) {
      if (timeoutId) {
        clearTimeout(timeoutId)
        timeoutId = null
      }
      request.signal.removeEventListener("abort", onClientAbort)
      const durationMs = Date.now() - startedAt

      if (request.signal.aborted && !timedOut) {
        return new Response(null, { status: 499, headers: buildSecurityHeaders(corsOrigin) })
      }

      if (hasFallback) {
        const reason = timedOut
          ? `timeout_${primaryTimeoutMs}ms`
          : error instanceof Error
            ? error.name
            : "network_error"
        console.warn(
          `[AI Proxy] Failover: role=${channel.role} host=${host} model=${channel.model} status=${reason} durationMs=${durationMs} -> switching to fallback`
        )
        continue
      }

      if (error instanceof Error && error.name === "AbortError") {
        return new Response(null, { status: 499, headers: buildSecurityHeaders(corsOrigin) })
      }

      console.error(
        `[AI Proxy] Request failed: role=${channel.role} host=${host} model=${channel.model} durationMs=${durationMs} error=${sanitizeErrorPreview(error instanceof Error ? error.message : "Unknown", channels)}`
      )
      return jsonResponse(
        { error: "Failed to reach AI service. Please try again later." },
        502,
        corsOrigin
      )
    }
  }

  return jsonResponse(
    { error: "AI service request failed. Please try again later." },
    502,
    corsOrigin
  )
}
