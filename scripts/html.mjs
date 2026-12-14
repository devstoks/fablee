// Gera um HTML por página (index.html, sobre/index.html, ..., 404.html) a partir de src/site/pages.js.
// Roda sozinho antes do "npm run dev" e do "npm run build". Não edite os HTML gerados: edite pages.js.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { PAGES, head, siteUrl } from './seo.mjs'
import { vercelJson } from './hosting.mjs'

const root = resolve(import.meta.dirname, '..')
export const fileOf = (p) => (p.path.endsWith('.html') ? p.path.slice(1) : `${p.path.slice(1)}index.html`)

const links = PAGES.filter((p) => !p.noindex)
  .map((p) => `<a href="${p.path}">${p.id === 'home' ? 'Início' : p.name}</a>`)
  .join(' · ')

for (const page of PAGES) {
  const html = `<!doctype html>
<!-- Gerado por scripts/html.mjs a partir de src/site/pages.js. Não edite à mão. -->
<html lang="pt-BR">
  <head>
${head(page)}
  </head>
  <body>
    <div id="root" data-page="${page.id}"><!--app--></div>
    <noscript>
      <style>.ld{display:none!important}</style>
      <nav style="font-family:system-ui,sans-serif;padding:24px;text-align:center">${links} · <a href="https://wa.me/5521984947929" rel="noopener noreferrer">WhatsApp</a></nav>
    </noscript>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
  const file = resolve(root, fileOf(page))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

// configuração da Vercel (cabeçalhos, cache e redirecionamentos)
writeFileSync(resolve(root, 'vercel.json'), JSON.stringify(vercelJson(), null, 2) + '\n')

if (!siteUrl()) console.warn('[html] Domínio não definido (src/lib/company.js > site ou SITE_URL): sem canonical, og:url e sitemap.')
console.log(`[html] ${PAGES.length} páginas geradas.`)
