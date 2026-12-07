import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { cafe } from './src/cafe/config'

/** Yayın adresini bulur: VITE_SITE_URL, yoksa Firebase proje kimliğinden https://<proje>.web.app */
function siteUrl(env: Record<string, string>) {
  const raw = env.VITE_SITE_URL || (env.VITE_FIREBASE_PROJECT_ID ? `https://${env.VITE_FIREBASE_PROJECT_ID}.web.app` : 'http://localhost:5173')
  return raw.replace(/\/+$/, '')
}

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function jsonLd(url: string) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const data = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    '@id': `${url}/#cafe`,
    name: cafe.name,
    description: cafe.seo.home.description,
    url: `${url}/`,
    image: `${url}/og-image.png`,
    logo: `${url}/icon-512.png`,
    servesCuisine: cafe.seo.cuisine,
    address: {
      '@type': 'PostalAddress',
      streetAddress: cafe.place.street,
      addressLocality: cafe.place.city,
      addressCountry: cafe.place.country,
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: cafe.contact.opens, closes: cafe.contact.closes },
    ],
    hasMenu: `${url}/menu`,
    sameAs: cafe.contact.instagram ? [cafe.contact.instagram] : [],
  }
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c')
}

/** cafe.config.ts'den index.html'i, manifest.webmanifest, robots.txt ve sitemap.xml'i üretir. */
function seo(url: string): Plugin {
  const pages = ['/', '/menu', '/etkinlikler']
  const manifest = JSON.stringify(
    {
      name: cafe.name,
      short_name: cafe.name,
      description: cafe.seo.shortDescription,
      lang: 'tr',
      start_url: '/',
      display: 'standalone',
      background_color: cafe.theme.petal,
      theme_color: cafe.theme.themeColor,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  )
  const vars: Record<string, string> = {
    SITE_URL: url,
    NAME: esc(cafe.name),
    SEO_TITLE: esc(cafe.seo.home.title),
    SEO_DESC: esc(cafe.seo.home.description),
    OG_TITLE: esc(cafe.seo.ogTitle),
    OG_DESC: esc(cafe.seo.ogDescription),
    OG_ALT: esc(cafe.seo.ogImageAlt),
    THEME_COLOR: esc(cafe.theme.themeColor),
    BG: cafe.theme.petal,
    INSTAGRAM: esc(cafe.contact.instagram),
  }
  return {
    name: 'cafe-seo',
    transformIndexHtml: (html) => {
      let out = html.replace('%JSON_LD%', () => jsonLd(url))
      for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`%${k}%`, v)
      return out
    },
    configureServer(server) {
      server.middlewares.use('/manifest.webmanifest', (_req, res) => {
        res.setHeader('Content-Type', 'application/manifest+json')
        res.end(manifest)
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: manifest + '\n' })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /sadakat\n\nSitemap: ${url}/sitemap.xml\n`,
      })
      const day = new Date().toISOString().slice(0, 10)
      const urls = pages
        .map((p) => `  <url><loc>${url}${p}</loc><lastmod>${day}</lastmod><priority>${p === '/' ? '1.0' : '0.8'}</priority></url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return { plugins: [react(), seo(siteUrl(env))] }
})
