import { useFileStore } from "@/store/files"
import { ClassificationSchema, BatchClassificationResult } from "@/types/organizer"

const AI_PROXY_ENDPOINT = "/api/ai"

interface RenameInput {
  userInput: string
  fileNames: string[]
}

type AIProxyPayload =
  | {
      action: "rename"
      userInput: string
      fileNames: string[]
      stream?: boolean
    }
  | {
      action: "classify_direct"
      userPrompt: string
      fileNames: string[]
      stream?: boolean
    }
  | {
      action: "classify_discover"
      userPrompt: string
      fileNames: string[]
      stream?: boolean
    }
  | {
      action: "classify_unify"
      userPrompt: string
      categories: string[]
      stream?: boolean
    }
  | {
      action: "classify_assign"
      schemaCategories: string[]
      fileNames: string[]
      stream?: boolean
    }

async function requestAIProxy(payload: AIProxyPayload, signal?: AbortSignal): Promise<Response> {
  const response = await fetch(AI_PROXY_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: payload.stream === false ? "application/json" : "text/event-stream",
    },
    body: JSON.stringify(payload),
    signal,
  })

  if (!response.ok) {
    let errorMessage = `AI request failed (${response.status})`
    try {
      const contentType = response.headers.get("content-type") || ""
      if (contentType.includes("application/json")) {
        const data = await response.json()
        if (typeof data?.error === "string" && data.error.trim()) {
          errorMessage = data.error
        }
      } else {
        const text = (await response.text()).trim()
        if (text) {
          errorMessage = text.slice(0, 200)
        }
      }
    } catch {
      // Fallback to default status error message
    }
    throw new Error(errorMessage)
  }

  return response
}

function isAbortError(error: unknown, signal?: AbortSignal): boolean {
  return Boolean(
    signal?.aborted ||
      (error instanceof Error && (error.name === "AbortError" || error.message === "Aborted"))
  )
}

async function extractTextResponse(response: Response, signal?: AbortSignal): Promise<string> {
  const contentType = (response.headers.get("content-type") || "").toLowerCase()
  if (contentType.includes("application/json")) {
    const data = await response.json()
    return data?.choices?.[0]?.message?.content || ""
  }
  return await readStream(response, signal)
}

function applyRenameJsonChunk(
  accumulatedLines: string,
  fileStore: ReturnType<typeof useFileStore>
): string {
  let remaining = accumulatedLines
  const jsonMatch = remaining.match(/(?:```json\n)?\s*\{["\s\S]*?\}\s*(?:\n```)?/)
  if (!jsonMatch) return remaining

  let jsonStr = jsonMatch[0]
  jsonStr = jsonStr.replace(/^```json\n|\n```$/g, "").trim()
  jsonStr = jsonStr.replace(/,\s*}/g, "}")

  try {
    const fullJson = JSON.parse(jsonStr)
    fileStore.applyRenamingRules(fullJson)
  } catch (error) {
    console.error("完整JSON解析失败，尝试提取键值对:", error)
    const keyValuePattern = /"([^"]+)"\s*:\s*"([^"]+)"/g
    let match: RegExpExecArray | null
    while ((match = keyValuePattern.exec(jsonStr)) !== null) {
      try {
        const jsonPair = JSON.parse(`{"${match[1]}":"${match[2]}"}`)
        fileStore.applyRenamingRules(jsonPair)
      } catch (pairError) {
        console.error("键值对解析错误:", pairError)
      }
    }
  }

  remaining = remaining.replace(jsonMatch[0], "")
  return remaining
}

export async function callGeminiAPI(input: RenameInput, signal?: AbortSignal): Promise<void> {
  const fileStore = useFileStore()

  try {
    const response = await requestAIProxy(
      {
        action: "rename",
        userInput: input.userInput,
        fileNames: input.fileNames,
        stream: true,
      },
      signal
    )

    const contentType = (response.headers.get("content-type") || "").toLowerCase()
    if (contentType.includes("application/json")) {
      const data = await response.json()
      const content = data?.choices?.[0]?.message?.content || ""
      if (content) {
        applyRenameJsonChunk(content, fileStore)
      }
      return
    }

    const reader = response.body?.getReader()
    if (!reader) throw new Error("无法获取响应流")

    const decoder = new TextDecoder()
    let accumulatedLines = ""
    let buffer = ""

    while (true) {
      if (signal?.aborted) {
        await reader.cancel().catch(() => undefined)
        break
      }

      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split("\n")
      buffer = lines.pop() || ""

      for (const line of lines) {
        const trimmed = line.trim()
        if (trimmed.startsWith("data: ")) {
          const jsonData = trimmed.slice(6).trim()
          if (jsonData === "[DONE]") continue

          try {
            const parsed = JSON.parse(jsonData)
            const content = parsed.choices?.[0]?.delta?.content || ""
            if (content) {
              accumulatedLines += content
              accumulatedLines = applyRenameJsonChunk(accumulatedLines, fileStore)
            }
          } catch (error) {
            console.error("JSON解析错误:", error)
          }
        }
      }
    }

    const trailing = decoder.decode()
    if (trailing) {
      buffer += trailing
    }
    const finalTrimmed = buffer.trim()
    if (finalTrimmed.startsWith("data: ")) {
      const jsonData = finalTrimmed.slice(6).trim()
      if (jsonData && jsonData !== "[DONE]") {
        try {
          const parsed = JSON.parse(jsonData)
          const content = parsed.choices?.[0]?.delta?.content || ""
          if (content) {
            accumulatedLines += content
          }
        } catch {
          // Ignore incomplete trailing SSE frame
        }
      }
    }

    if (accumulatedLines.trim()) {
      applyRenameJsonChunk(accumulatedLines, fileStore)
    }
  } catch (error) {
    if (isAbortError(error, signal)) {
      return
    }
    console.error("callGeminiAPI错误:", error)
    throw error
  }
}

/**
 * AI 文件分类接口
 * 根据用户需求和文件列表生成文件夹分类方案
 */
export async function callGeminiForClassification(
  fileNames: string[],
  userPrompt: string,
  signal?: AbortSignal
): Promise<any> {
  try {
    const response = await requestAIProxy(
      {
        action: "classify_direct",
        userPrompt,
        fileNames,
        stream: true,
      },
      signal
    )

    const accumulatedText = await extractTextResponse(response, signal)

    // 提取 JSON 对象
    const jsonMatch = accumulatedText.match(/\{[\s\S]*"categories"[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("AI response does not contain valid classification plan")
    }

    let jsonStr = jsonMatch[0]
    // 清理可能的 markdown 代码块标记
    jsonStr = jsonStr.replace(/```json\n?|\n?```/g, "").trim()

    const classificationPlan = JSON.parse(jsonStr)

    // 验证返回的数据结构
    if (!classificationPlan.categories || typeof classificationPlan.categories !== "object") {
      throw new Error("Invalid classification plan structure")
    }

    return classificationPlan
  } catch (error) {
    if (isAbortError(error, signal)) {
      throw new Error("Classification aborted by user")
    }
    console.error("[Classification] Error:", error)
    throw error
  }
}

// --- Scalable Classification Implementation ---

const SMALL_BATCH_THRESHOLD = 50 // Conservative file count limit
const TOKEN_SAFETY_LIMIT = 2000 // Switch to Map-Reduce if input tokens exceed this
const SCAN_BATCH_SIZE = 300
const EXECUTION_BATCH_SIZE = 50 // Reduced from 100 to ensure strict JSON output fits in tokens

// Types for callback phases
export type ClassificationPhase =
  | "SCANNING"
  | "UNIFYING"
  | "REVIEWING_SCHEMA"
  | "CLASSIFYING"
  | "COMPLETED"
export type ProgressCallback = (
  phase: ClassificationPhase,
  progress: number,
  total: number,
  message?: string
) => void
export type SchemaReviewCallback = (schema: ClassificationSchema) => Promise<ClassificationSchema>

/**
 * Scalable Classification Entry Point
 */
export async function callGeminiForScalableClassification(
  fileNames: string[],
  userPrompt: string,
  onProgress: ProgressCallback,
  onSchemaReview: SchemaReviewCallback,
  signal?: AbortSignal
): Promise<any> {
  const estimatedTokens =
    estimateTokens(JSON.stringify(fileNames)) + estimateTokens(userPrompt) + 500 // buffer

  const useScalable =
    fileNames.length > SMALL_BATCH_THRESHOLD || estimatedTokens > TOKEN_SAFETY_LIMIT

  if (!useScalable) {
    // FAST PATH: Direct Classification
    onProgress("CLASSIFYING", 0, fileNames.length, "Running direct classification...")
    const plan = await callGeminiForClassification(fileNames, userPrompt, signal)
    onProgress("COMPLETED", fileNames.length, fileNames.length, "Done")
    return plan
  } else {
    // SCALABLE PATH: Map-Reduce-Review
    return await runMapReduceClassification(
      fileNames,
      userPrompt,
      onProgress,
      onSchemaReview,
      signal
    )
  }
}

function estimateTokens(text: string): number {
  // Rough estimation: 1 token ~= 4 chars for English, but closer to 2-3 for mixed code/filenames
  return Math.ceil(text.length / 3.5)
}

async function runMapReduceClassification(
  fileNames: string[],
  userPrompt: string,
  onProgress: ProgressCallback,
  onSchemaReview: SchemaReviewCallback,
  signal?: AbortSignal
): Promise<any> {
  // Phase 1: Structure Discovery (Scan)
  const potentialCategories: string[] = []
  const scanChunks = chunkArray(fileNames, SCAN_BATCH_SIZE)

  for (let i = 0; i < scanChunks.length; i++) {
    const chunk = scanChunks[i]
    onProgress(
      "SCANNING",
      i * SCAN_BATCH_SIZE,
      fileNames.length,
      `Scanning batch ${i + 1}/${scanChunks.length}...`
    )

    const categories = await phase1_structureDiscovery(chunk, userPrompt, signal)
    potentialCategories.push(...categories)
  }

  // Phase 2: Reduce (Unify Schema)
  onProgress("UNIFYING", 0, 0, "Unifying classification schema...")
  const uniqueCategories = [...new Set(potentialCategories)]
  let schema = await phase2_schemaUnification(uniqueCategories, userPrompt, signal)

  // USER INTERACTION: Review Schema
  onProgress("REVIEWING_SCHEMA", 0, 0, "Waiting for user review...")
  schema = await onSchemaReview(schema)

  // Phase 3: Strict Execution
  const execChunks = chunkArray(fileNames, EXECUTION_BATCH_SIZE)
  const finalPlan: any = { categories: {} }

  // Initialize Plan with Schema
  for (const [catName, info] of Object.entries(schema.categories)) {
    finalPlan.categories[catName] = {
      files: [],
      description: info.description,
    }
  }

  for (let i = 0; i < execChunks.length; i++) {
    const chunk = execChunks[i]
    onProgress(
      "CLASSIFYING",
      i * EXECUTION_BATCH_SIZE,
      fileNames.length,
      `Classifying batch ${i + 1}/${execChunks.length}...`
    )

    const batchParam = { schema, files: chunk }
    const assignments = await phase3_strictAssignment(batchParam, signal)

    // Merge results
    for (const [filename, category] of Object.entries(assignments.fileAssignments)) {
      if (finalPlan.categories[category]) {
        finalPlan.categories[category].files.push(filename)
      } else {
        console.warn(
          `AI assigned to unknown category: ${category}, putting directly into map but this shouldn't happen with strict mode.`
        )
        if (!finalPlan.categories[category]) {
          finalPlan.categories[category] = {
            files: [],
            description: "Auto-created during execution",
          }
        }
        finalPlan.categories[category].files.push(filename)
      }
    }
  }

  onProgress("COMPLETED", fileNames.length, fileNames.length, "All Done")
  return finalPlan
}

// --- Helper Phases ---

async function phase1_structureDiscovery(
  files: string[],
  prompt: string,
  signal?: AbortSignal
): Promise<string[]> {
  try {
    const res = await requestAIProxy(
      {
        action: "classify_discover",
        userPrompt: prompt,
        fileNames: files,
        stream: true,
      },
      signal
    )
    const text = await extractTextResponse(res, signal)
    const json = extractJSON(text)
    return Array.isArray(json) ? json : []
  } catch (error) {
    if (isAbortError(error, signal)) {
      throw new Error("Classification aborted by user")
    }
    console.error("Phase 1 parse error", error)
    return []
  }
}

async function phase2_schemaUnification(
  categories: string[],
  prompt: string,
  signal?: AbortSignal
): Promise<ClassificationSchema> {
  try {
    const res = await requestAIProxy(
      {
        action: "classify_unify",
        userPrompt: prompt,
        categories,
        stream: true,
      },
      signal
    )
    const text = await extractTextResponse(res, signal)
    const json = extractJSON(text)
    return json as ClassificationSchema
  } catch (error) {
    if (isAbortError(error, signal)) {
      throw new Error("Classification aborted by user")
    }
    throw error
  }
}

async function phase3_strictAssignment(
  params: { schema: ClassificationSchema; files: string[] },
  signal?: AbortSignal
): Promise<BatchClassificationResult> {
  try {
    const res = await requestAIProxy(
      {
        action: "classify_assign",
        schemaCategories: Object.keys(params.schema.categories),
        fileNames: params.files,
        stream: true,
      },
      signal
    )
    const text = await extractTextResponse(res, signal)
    return extractJSON(text) as BatchClassificationResult
  } catch (error) {
    if (isAbortError(error, signal)) {
      throw new Error("Classification aborted by user")
    }
    throw error
  }
}

// --- Utils ---

function chunkArray<T>(array: T[], size: number): T[][] {
  const result: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size))
  }
  return result
}

// Helper to extract JSON from AI response (which might have markdown)
function extractJSON(text: string): any {
  const match =
    text.match(/```json\s*([\s\S]*?)\s*```/) ||
    text.match(/\{[\s\S]*\}/) ||
    text.match(/\[[\s\S]*\]/)
  if (match) {
    try {
      return JSON.parse(match[1] || match[0])
    } catch {
      // fallback: try cleaning
      return JSON.parse(text.replace(/```json/g, "").replace(/```/g, ""))
    }
  }
  throw new Error("No JSON found")
}

// Helper to read SSE stream to completion and accumulate content
async function readStream(response: Response, signal?: AbortSignal): Promise<string> {
  const reader = response.body?.getReader()
  if (!reader) return ""

  const decoder = new TextDecoder()
  let acc = ""
  let buffer = ""

  while (true) {
    if (signal?.aborted) {
      await reader.cancel().catch(() => undefined)
      throw new Error("Classification aborted by user")
    }
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    const lines = buffer.split("\n")
    // Keep the incomplete last line in the buffer
    buffer = lines.pop() || ""

    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.startsWith("data: ")) {
        const data = trimmed.slice(6).trim()
        if (data === "[DONE]") continue

        try {
          const parsed = JSON.parse(data)
          const content = parsed.choices?.[0]?.delta?.content || ""
          acc += content
        } catch (e) {
          // Ignore parse errors for intermediate chunks
          console.debug("Stream parse error:", e)
        }
      }
    }
  }

  const trailing = decoder.decode()
  if (trailing) {
    buffer += trailing
  }
  const finalTrimmed = buffer.trim()
  if (finalTrimmed.startsWith("data: ")) {
    const data = finalTrimmed.slice(6).trim()
    if (data && data !== "[DONE]") {
      try {
        const parsed = JSON.parse(data)
        const content = parsed.choices?.[0]?.delta?.content || ""
        acc += content
      } catch {
        // Ignore incomplete trailing frame
      }
    }
  }

  return acc
}
