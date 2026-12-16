import { readFile, writeFile } from 'node:fs/promises'

const { VITE_SITE_URL, CF_PAGES_URL } = process.env
if (!VITE_SITE_URL && !CF_PAGES_URL) throw new Error('Define VITE_SITE_URL con el dominio público HTTPS')
const site = new URL(VITE_SITE_URL || CF_PAGES_URL)
if (site.protocol !== 'https:' || site.pathname !== '/') throw new Error('Usa un dominio HTTPS sin subdirectorios')
if (!VITE_SITE_URL && site.hostname.endsWith('.pages.dev')) {
  site.hostname = site.hostname.split('.').slice(-3).join('.')
}
const url = site.origin + '/'
const image = url + 'images/seo/og-image.png'
const file = 'dist/index.html'
const html = await readFile(file, 'utf8')
const tags = `<!-- seo:start -->
    <link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Julio Aller Acuña, desarrollo backend y ciberseguridad. Faro en la costa gallega." />
    <meta name="twitter:image" content="${image}" />
    <!-- seo:end -->`
await writeFile(file, html.includes('<!-- seo:start -->') ? html.replace(/<!-- seo:start -->[^]*?<!-- seo:end -->/, tags) : html.replace('</head>', tags + '\n  </head>'))
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`)
