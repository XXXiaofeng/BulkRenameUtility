#!/usr/bin/env node

import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import {
  SEO_ROUTES,
  SITE_URL,
  SITE_NAME,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  getCanonicalUrl
} from "../src/seo/routes-data.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, "..")
const DIST_DIR = path.join(ROOT_DIR, "dist")
const PUBLIC_DIR = path.join(ROOT_DIR, "public")

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

function buildStaticShell(mainHtml) {
  return `<div class="app-container min-h-screen flex flex-col">
  <header class="px-4 pb-0 mt-1 w-full leading-6 text-black sm:px-6 bg-white shadow-sm sticky top-0 z-50">
    <div class="w-full mx-auto h-16 md:h-12 flex items-center px-4 sm:px-3 justify-between max-w-7xl">
      <a href="/" class="flex items-center text-2xl tracking-tight leading-8 text-black font-medium">
        <img src="/favicon-32x32.png" alt="Bulk Rename Utility logo" width="24" height="24" class="w-6 h-6 mr-2" />
        <span>Bulk Rename Utility</span>
      </a>
      <nav aria-label="Primary Navigation" class="flex items-center gap-x-6">
        <a href="/">Home</a>
        <a href="/file-organizer">File Organizer</a>
        <a href="/photo-renamer">Photo Renamer</a>
        <a href="/about">About</a>
        <a href="/blog">Blog</a>
      </nav>
    </div>
  </header>
  <main class="flex-grow">${mainHtml}</main>
  <footer class="bg-gray-50 border-t border-gray-200 mt-auto">
    <div class="max-w-5xl mx-auto px-4 py-8 text-center">
      <nav aria-label="Footer Navigation" class="flex flex-wrap justify-center gap-6 mb-4">
        <a href="/">Bulk Rename Utility</a>
        <a href="/file-organizer">AI File Organizer</a>
        <a href="/photo-renamer">Photo Renamer</a>
        <a href="/duplicate-finder">Duplicate Finder</a>
        <a href="/file-cleaner">File Cleaner</a>
        <a href="/blog">Blog</a>
        <a href="/about">About Us</a>
        <a href="/contact">Contact</a>
        <a href="/privacy">Privacy Policy</a>
      </nav>
      <p class="text-gray-600 text-sm">Copyright © 2024–2026 <a href="/">bulk-rename-utility.com</a>. All rights reserved.</p>
      <p class="text-gray-500 text-sm">Open source on <a href="https://github.com/XXXiaofeng/BulkRenameUtility" target="_blank" rel="noopener noreferrer">GitHub</a> · Credit to <a href="https://github.com/JasonGrass/rename" target="_blank" rel="noopener noreferrer">rename.jgrass.xyz</a></p>
    </div>
  </footer>
</div>`
}

function buildHeadTags(route) {
  const canonicalUrl = getCanonicalUrl(route.path)
  const title = escapeHtml(route.title)
  const desc = escapeAttr(route.description)
  const ogTitle = escapeAttr(route.title)
  const ogType = escapeAttr(route.ogType || "website")
  const ogUrl = escapeAttr(canonicalUrl)
  const jsonLdStr = JSON.stringify(route.jsonLd).replace(/<\/script/gi, "<\\/script")

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${ogUrl}" />`,
    `<meta property="og:title" content="${ogTitle}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:url" content="${ogUrl}" />`,
    `<meta property="og:image" content="${escapeAttr(OG_IMAGE_URL)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${ogTitle}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${escapeAttr(OG_IMAGE_URL)}" />`,
    `<script id="seo-jsonld" type="application/ld+json">${jsonLdStr}</script>`
  ].join("\n    ")
}

function injectIntoTemplate(templateHtml, headTags, appInnerHtml) {
  let html = templateHtml
  // Replace the SEO head marker block
  const markerRegex = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/
  if (!markerRegex.test(html)) {
    throw new Error("Missing <!-- SEO_HEAD_START --> ... <!-- SEO_HEAD_END --> markers in dist/index.html")
  }
  html = html.replace(
    markerRegex,
    `<!-- SEO_HEAD_START -->\n    ${headTags}\n    <!-- SEO_HEAD_END -->`
  )

  const appDivRegex = /<div id="app">[\s\S]*?<\/div>/
  if (!appDivRegex.test(html)) {
    throw new Error('Missing <div id="app"></div> in dist/index.html')
  }
  html = html.replace(appDivRegex, `<div id="app">${appInnerHtml}</div>`)
  return html
}

function generateSitemapXml() {
  const today = new Date().toISOString().split("T")[0]
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  for (const route of SEO_ROUTES) {
    xml += "  <url>\n"
    xml += `    <loc>${getCanonicalUrl(route.path)}</loc>\n`
    xml += `    <lastmod>${today}</lastmod>\n`
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`
    xml += `    <priority>${route.priority}</priority>\n`
    xml += "  </url>\n"
  }
  xml += "</urlset>\n"
  return xml
}

function main() {
  const templatePath = path.join(DIST_DIR, "index.html")
  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/index.html not found at ${templatePath}. Run vite build first.`)
  }
  const templateHtml = fs.readFileSync(templatePath, "utf8")

  // 1. Pre-render every canonical route into dist/<outputFile>
  for (const route of SEO_ROUTES) {
    const headTags = buildHeadTags(route)
    const shell = buildStaticShell(route.staticHtml)
    const renderedHtml = injectIntoTemplate(templateHtml, headTags, shell)
    const targetPath = path.join(DIST_DIR, route.outputFile)
    fs.mkdirSync(path.dirname(targetPath), { recursive: true })
    fs.writeFileSync(targetPath, renderedHtml, "utf8")
  }

  // 2. Generate real 404.html (served with HTTP 404 by Vercel)
  const notFoundHead = [
    "<title>Page Not Found | Bulk Rename Utility</title>",
    '<meta name="description" content="The page you requested could not be found. Return to Bulk Rename Utility to batch rename and organize files locally." />',
    '<meta name="robots" content="noindex, follow" />'
  ].join("\n    ")
  const notFoundBody = buildStaticShell(`
    <section class="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p class="text-lg text-gray-600 mb-6">The page you requested does not exist or has been moved.</p>
      <p><a href="/">Return to Bulk Rename Utility</a> · <a href="/file-organizer">AI File Organizer</a> · <a href="/photo-renamer">Photo Renamer</a> · <a href="/blog">Blog</a></p>
    </section>
  `)
  fs.writeFileSync(
    path.join(DIST_DIR, "404.html"),
    injectIntoTemplate(templateHtml, notFoundHead, notFoundBody),
    "utf8"
  )

  // 3. Write fresh sitemap.xml into both public/ and dist/
  const sitemapXml = generateSitemapXml()
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemapXml, "utf8")
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8")

  console.log(`✅ Static SEO build complete: ${SEO_ROUTES.length} routes pre-rendered + 404.html + sitemap.xml`)
}

main()
