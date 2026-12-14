// Depois do build: coloca o HTML pronto de cada página dentro de dist (bom para o Google, o Bing e as prévias),
// avisa o navegador para baixar o código da página antes (modulepreload) e gera sitemap.xml, robots.txt e _redirects.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { PAGES, siteUrl } from './seo.mjs'
import { netlifyHeaders, netlifyRedirects } from './hosting.mjs'
import { PAGE_FILES } from '../src/pages/index.js'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const fileOf = (p) => (p.path.endsWith('.html') ? p.path.slice(1) : `${p.path.slice(1)}index.html`)
const base = siteUrl()

const { render } = await import(pathToFileURL(resolve(root, '.ssr/entry-server.js')).href)
const manifest = JSON.parse(readFileSync(resolve(dist, '.vite/manifest.json'), 'utf8'))

// arquivos JS que a página precisa (o chunk dela e os que ele importa)
const chunksOf = (key, seen = new Set()) => {
  const m = manifest[key]
  if (!m || seen.has(key)) return []
  seen.add(key)
  return [m.file, ...(m.imports || []).flatMap((k) => chunksOf(k, seen))]
}

for (const page of PAGES) {
  const file = resolve(dist, fileOf(page))
  let html = readFileSync(file, 'utf8')
  const app = render(page.id)
  html = html.replace('<!--app-->', app)
  const already = new Set([...html.matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g)].map((m) => m[1]))
  const preload = [...new Set(chunksOf(PAGE_FILES[page.id]))]
    .filter((f) => !already.has(f))
    .map((f) => `    <link rel="modulepreload" crossorigin href="/${f}">`)
    .join('\n')
  if (preload) html = html.replace('</head>', `${preload}\n  </head>`)
  html = html.replace(/\n?<!-- Gerado por scripts\/html\.mjs[^>]*-->/, '')
  writeFileSync(file, html)
}

// sitemap.xml e robots.txt
const indexable = PAGES.filter((p) => !p.noindex)
const today = new Date().toISOString().slice(0, 10)
if (base) {
  const urls = indexable
    .map((p) => `  <url>\n    <loc>${base}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.priority || '0.5'}</priority>\n  </url>`)
    .join('\n')
  writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
writeFileSync(
  resolve(dist, 'robots.txt'),
  `# Todos os robôs de busca podem ler o site inteiro.\nUser-agent: *\nAllow: /\n` + (base ? `\nSitemap: ${base}/sitemap.xml\n` : '')
)

// Netlify e Cloudflare Pages: cabeçalhos e redirecionamentos 301
writeFileSync(resolve(dist, '_headers'), netlifyHeaders())
writeFileSync(resolve(dist, '_redirects'), netlifyRedirects())

// limpa o que não deve ir para o ar
rmSync(resolve(dist, '.vite'), { recursive: true, force: true })
if (existsSync(resolve(root, '.ssr'))) rmSync(resolve(root, '.ssr'), { recursive: true, force: true })

console.log(`[prerender] ${PAGES.length} páginas prontas${base ? `, sitemap com ${indexable.length} endereços` : ' (sem domínio: sitemap não gerado)'}.`)
