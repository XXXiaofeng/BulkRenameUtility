import {
  SITE_NAME,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  findRouteSeo,
  getCanonicalUrl
} from "./routes-data.js"

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function upsertCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", "canonical")
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

function upsertJsonLd(data: Record<string, unknown> | null) {
  const existing = document.getElementById("seo-jsonld")
  if (!data) {
    if (existing) existing.remove()
    return
  }
  let el = existing
  if (!el) {
    el = document.createElement("script")
    el.id = "seo-jsonld"
    el.setAttribute("type", "application/ld+json")
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export function applyRouteSeo(routePath: string) {
  if (typeof document === "undefined") return

  const routeSeo = findRouteSeo(routePath)
  if (!routeSeo) {
    document.title = "Page Not Found | Bulk Rename Utility"
    upsertMeta("name", "description", "The page you are looking for could not be found. Return to Bulk Rename Utility to batch rename and organize files locally.")
    upsertMeta("name", "robots", "noindex, follow")
    upsertCanonical(getCanonicalUrl("/"))
    upsertJsonLd(null)
    return
  }

  const canonicalUrl = getCanonicalUrl(routeSeo.path)
  document.documentElement.lang = "en"
  document.title = routeSeo.title

  upsertMeta("name", "description", routeSeo.description)
  upsertMeta("name", "robots", "index, follow")
  upsertCanonical(canonicalUrl)

  // Open Graph
  upsertMeta("property", "og:title", routeSeo.title)
  upsertMeta("property", "og:description", routeSeo.description)
  upsertMeta("property", "og:type", routeSeo.ogType || "website")
  upsertMeta("property", "og:url", canonicalUrl)
  upsertMeta("property", "og:image", OG_IMAGE_URL)
  upsertMeta("property", "og:image:width", OG_IMAGE_WIDTH)
  upsertMeta("property", "og:image:height", OG_IMAGE_HEIGHT)
  upsertMeta("property", "og:site_name", SITE_NAME)
  upsertMeta("property", "og:locale", "en_US")

  // Twitter Card
  upsertMeta("name", "twitter:card", "summary_large_image")
  upsertMeta("name", "twitter:title", routeSeo.title)
  upsertMeta("name", "twitter:description", routeSeo.description)
  upsertMeta("name", "twitter:image", OG_IMAGE_URL)

  // Structured data
  upsertJsonLd(routeSeo.jsonLd)
}
