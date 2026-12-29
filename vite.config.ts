import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const site =
    loadEnv(mode, process.cwd(), 'SITE_URL').SITE_URL?.trim() || 'https://devenglish90.hebertdev.com'
  const origin = site ? new URL(site).origin : ''
  if (site && (!origin.startsWith('https://') || site.replace(/\/$/, '') !== origin))
    throw Error('SITE_URL debe ser un origen HTTPS sin ruta.')
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'public-metadata',
        apply: 'build',
        generateBundle() {
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
          })
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`,
          })
        },
        transformIndexHtml(html) {
          return html
            .replace(
              '"@type": "WebApplication",',
              `"@type": "WebApplication", "url": "${origin}/", "image": "${origin}/devenglish-90.png",`,
            )
            .replaceAll('content="/devenglish-90.png"', `content="${origin}/devenglish-90.png"`)
            .replace(
              '</head>',
              `<link rel="canonical" href="${origin}/" /><meta property="og:url" content="${origin}/" /></head>`,
            )
        },
      },
    ],
  }
})
