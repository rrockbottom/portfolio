import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
    : ''
  const siteUrl = (
    env.VITE_SITE_URL ||
    vercelUrl ||
    (command === 'build' ? 'https://rockbottom.example.com' : 'http://localhost:5173')
  ).replace(/\/+$/, '')

  if (command === 'build' && !env.VITE_SITE_URL && !vercelUrl) {
    console.warn(
      '\n[ROCKBOTTOM] VITE_SITE_URL is not set. Canonical URLs and the sitemap use a placeholder domain. Set VITE_SITE_URL before deploying.\n',
    )
  }

  return {
    plugins: [
      react(),
      {
        name: 'rockbottom-seo',
        transformIndexHtml(html) {
          return html.replaceAll('%SITE_URL%', siteUrl)
        },
        closeBundle() {
          const dist = resolve(process.cwd(), 'dist')
          const today = new Date().toISOString().slice(0, 10)
          try {
            mkdirSync(dist, { recursive: true })
            writeFileSync(
              resolve(dist, 'sitemap.xml'),
              `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
            )
            writeFileSync(
              resolve(dist, 'robots.txt'),
              `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
            )
          } catch (error) {
            console.warn('[ROCKBOTTOM] Could not generate sitemap.xml / robots.txt', error)
          }
        },
      },
    ],
    server: {
      port: 5173,
      host: true,
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      sourcemap: false,
    },
  }
})
