// Confere o site gerado (rode depois do build: npm run build && npm run check).
// Verifica, em cada página: título e descrição únicos, um só H1, ordem dos títulos, canonical, noindex,
// textos alternativos, links internos quebrados (e âncoras), links externos seguros e dados estruturados válidos.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { PAGES, siteUrl } from './seo.mjs'

const dist = resolve(import.meta.dirname, '../dist')
if (!existsSync(dist)) {
  console.error('Rode "npm run build" antes.')
  process.exit(1)
}
const base = siteUrl()
const problems = []
const warn = []
const bad = (page, msg) => problems.push(`${page}: ${msg}`)

const fileOf = (p) => (p.path.endsWith('.html') ? p.path.slice(1) : `${p.path.slice(1)}index.html`)
const html = Object.fromEntries(PAGES.map((p) => [p.path, readFileSync(join(dist, fileOf(p)), 'utf8')]))
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
const idsOf = (h) => new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))

// arquivo que o servidor entregaria para um endereço interno
const resolveFile = (path) => {
  const clean = decodeURI(path.split('#')[0].split('?')[0])
  const f = join(dist, clean)
  if (clean.endsWith('/')) return existsSync(join(f, 'index.html')) ? join(f, 'index.html') : null
  if (existsSync(f) && statSync(f).isFile()) return f
  return null
}

const titles = new Map()
const descs = new Map()
const externals = new Set()

for (const page of PAGES) {
  const h = html[page.path]
  const name = page.path
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1]
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1]
  if (!title) bad(name, 'sem <title>')
  else {
    if (titles.has(title)) bad(name, `título repetido em ${titles.get(title)}`)
    titles.set(title, name)
    if (title.length > 65) warn.push(`${name}: título com ${title.length} caracteres (ideal até ~60)`)
  }
  if (!desc) bad(name, 'sem meta description')
  else {
    if (descs.has(desc)) bad(name, `descrição repetida em ${descs.get(desc)}`)
    descs.set(desc, name)
    if (desc.length > 160 || desc.length < 70) warn.push(`${name}: descrição com ${desc.length} caracteres (ideal 70 a 160)`)
  }

  // indexação
  const robots = (h.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || ''
  const noindex = /noindex/.test(robots)
  if (page.noindex && !noindex) bad(name, 'deveria ter noindex')
  if (!page.noindex && noindex) bad(name, 'está com noindex por engano')
  const canonical = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1]
  if (base && !page.noindex && canonical !== `${base}${page.path}`) bad(name, `canonical errado: ${canonical}`)
  if (!/<meta property="og:image" content="[^"]+"/.test(h)) bad(name, 'sem og:image')

  // títulos (H1 a H6)
  const body = h.slice(h.indexOf('<body'))
  const heads = [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [Number(m[1]), strip(m[2])])
  const h1 = heads.filter(([l]) => l === 1)
  if (h1.length !== 1) bad(name, `${h1.length} H1 (deve ter 1)`)
  let last = 0
  for (const [l, t] of heads) {
    if (last && l > last + 1) bad(name, `título pula nível: H${last} -> H${l} ("${t.slice(0, 40)}")`)
    last = l
  }
  if (!h.includes('<!--app-->') && heads.length === 0) bad(name, 'sem conteúdo pré-renderizado')

  // imagens
  for (const m of body.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) bad(name, `imagem sem alt: ${m[0].slice(0, 80)}`)

  // links
  for (const m of body.matchAll(/<a\b[^>]*>/g)) {
    const tag = m[0]
    const href = (tag.match(/href="([^"]*)"/) || [])[1]
    if (href === undefined) continue
    if (/target="_blank"/.test(tag) && !/rel="[^"]*noopener/.test(tag)) bad(name, `link em nova aba sem noopener: ${href}`)
    if (/^https?:/.test(href)) {
      externals.add(href)
      continue
    }
    if (/^(mailto:|tel:)/.test(href)) continue
    if (href.startsWith('#')) {
      if (href.length > 1 && !idsOf(h).has(href.slice(1))) bad(name, `âncora inexistente: ${href}`)
      continue
    }
    const target = resolveFile(href.startsWith('/') ? href : new URL(href, `http://x${page.path}`).pathname)
    if (!target) bad(name, `link quebrado: ${href}`)
    else if (href.includes('#')) {
      const id = href.split('#')[1]
      if (id && !idsOf(readFileSync(target, 'utf8')).has(id)) bad(name, `âncora inexistente: ${href}`)
    }
  }
  // arquivos locais referenciados (scripts, estilos, ícones, imagens)
  for (const m of h.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    if (m[1].endsWith('/')) continue
    if (!resolveFile(m[1])) bad(name, `arquivo não encontrado: ${m[1]}`)
  }

  // dados estruturados
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1])
    } catch {
      bad(name, 'JSON-LD inválido')
    }
  }
}

// sitemap e robots
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8')
if (/Disallow:\s*\/\s*$/m.test(robots)) bad('robots.txt', 'bloqueia o site inteiro')
if (base) {
  if (!existsSync(join(dist, 'sitemap.xml'))) bad('sitemap.xml', 'não gerado')
  else {
    const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8')
    for (const p of PAGES.filter((x) => !x.noindex)) if (!sm.includes(`<loc>${base}${p.path}</loc>`)) bad('sitemap.xml', `falta ${p.path}`)
    if (!robots.includes('Sitemap:')) bad('robots.txt', 'sem a linha Sitemap')
  }
} else warn.push('Domínio não definido: sem canonical, og:url e sitemap.xml (preencha "site" em src/lib/company.js)')
if (!existsSync(join(dist, '404.html'))) bad('404.html', 'não existe')

// imagens pesadas
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))
for (const f of walk(dist)) {
  const kb = statSync(f).size / 1024
  if (/\.(png|jpe?g|webp|avif|gif)$/.test(f) && kb > 300) warn.push(`imagem pesada: ${relative(dist, f)} (${Math.round(kb)} KB)`)
}

console.log(`Páginas conferidas: ${PAGES.length}`)
console.log(`Links externos encontrados (confira se abrem): ${[...externals].join(', ')}`)
for (const w of warn) console.log(`aviso  ${w}`)
if (problems.length) {
  for (const p of problems) console.log(`ERRO   ${p}`)
  process.exit(1)
}
console.log('Nenhum erro encontrado.')
