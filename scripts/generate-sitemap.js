#!/usr/bin/env node

import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { SEO_ROUTES, getCanonicalUrl } from "../src/seo/routes-data.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, "..")

function generateSitemap() {
  const today = new Date().toISOString().split("T")[0]
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'

  SEO_ROUTES.forEach((page) => {
    xml += "  <url>\n"
    xml += `    <loc>${getCanonicalUrl(page.path)}</loc>\n`
    xml += `    <lastmod>${today}</lastmod>\n`
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`
    xml += `    <priority>${page.priority}</priority>\n`
    xml += "  </url>\n"
  })

  xml += "</urlset>\n"
  return xml
}

function main() {
  const sitemapContent = generateSitemap()
  const publicPath = path.join(ROOT_DIR, "public", "sitemap.xml")
  fs.writeFileSync(publicPath, sitemapContent, "utf8")

  const distDir = path.join(ROOT_DIR, "dist")
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapContent, "utf8")
  }

  console.log(`✅ Sitemap generated (${SEO_ROUTES.length} URLs) -> ${publicPath}`)
}

main()
