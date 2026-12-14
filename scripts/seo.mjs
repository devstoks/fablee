// Monta o <head> de cada página: título, descrição, canonical, Open Graph, verificação e dados estruturados (Schema.org).
// Usado por scripts/html.mjs (gera os HTML) e scripts/prerender.mjs (sitemap).
import { PAGES, byId } from '../src/site/pages.js'
import { COMPANY } from '../src/lib/company.js'

export const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests"

export const SOCIAL = ['https://www.instagram.com/fablee.co/', 'https://linktr.ee/fablee.co']

// Domínio: variável de ambiente SITE_URL ou o campo "site" de src/lib/company.js
export const siteUrl = () => (process.env.SITE_URL || COMPANY.site || '').trim().replace(/\/+$/, '')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const filled = (v) => v && String(v).trim()

function organization(base) {
  const org = {
    '@type': 'Organization',
    '@id': `${base}/#organizacao`,
    name: 'Fablee',
    url: `${base}/`,
    logo: { '@type': 'ImageObject', url: `${base}/logo.png`, width: 512, height: 512 },
    image: `${base}/og.png`,
    slogan: 'Mais que um nome.',
    description: 'Estúdio de produto digital que cria sistemas, aplicativos e sites sob medida.',
    sameAs: SOCIAL,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      url: `${base}/contato/`,
      availableLanguage: ['pt-BR'],
      ...(filled(COMPANY.email) ? { email: COMPANY.email } : {}),
    },
  }
  if (filled(COMPANY.razaoSocial)) org.legalName = COMPANY.razaoSocial
  if (filled(COMPANY.cnpj)) org.taxID = COMPANY.cnpj
  if (filled(COMPANY.email)) org.email = COMPANY.email
  return org
}

function breadcrumb(page, base) {
  const trail = [byId.home]
  if (page.parent) trail.push(byId[page.parent])
  trail.push(page)
  return {
    '@type': 'BreadcrumbList',
    '@id': `${base}${page.path}#trilha`,
    itemListElement: trail.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.id === 'home' ? 'Início' : p.name,
      item: `${base}${p.path}`,
    })),
  }
}

export function jsonLd(page, base) {
  const graph = []
  const website = { '@type': 'WebSite', '@id': `${base}/#site`, url: `${base}/`, name: 'Fablee', inLanguage: 'pt-BR', publisher: { '@id': `${base}/#organizacao` } }
  const webpage = {
    '@type': page.type || 'WebPage',
    '@id': `${base}${page.path}#pagina`,
    url: `${base}${page.path}`,
    name: page.title,
    description: page.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': `${base}/#site` },
    about: { '@id': `${base}/#organizacao` },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${base}/og.png` },
  }
  if (page.id !== 'home') webpage.breadcrumb = { '@id': `${base}${page.path}#trilha` }
  graph.push(organization(base), website, webpage)
  if (page.id !== 'home') graph.push(breadcrumb(page, base))

  if (page.id === 'solucoes') {
    const services = [
      ['Desenvolvimento de sistemas sob medida', 'Sistemas web e painéis de gestão feitos para a operação do seu negócio.'],
      ['Desenvolvimento de aplicativos', 'Aplicativos para Android e iOS e aplicativos web, do protótipo à publicação.'],
      ['Criação de sites', 'Sites institucionais rápidos, acessíveis e prontos para os mecanismos de busca.'],
    ]
    graph.push({
      '@type': 'ItemList',
      name: 'Soluções da Fablee',
      itemListElement: services.map(([name, description], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name, description, provider: { '@id': `${base}/#organizacao` }, areaServed: { '@type': 'Country', name: 'Brasil' } },
      })),
    })
  }

  if (page.id === 'tappup' || page.id === 'projetos') {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${base}/projetos/tappup/#produto`,
      name: 'TappUP',
      url: `${base}/projetos/tappup/`,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Sistema para restaurantes, bares e cafeterias',
      operatingSystem: 'Web (navegador em computador, tablet e celular)',
      description:
        'Sistema para restaurantes, bares e cafeterias: cardápio na mesa por NFC ou QR Code, pedidos ao vivo para cozinha, balcão e garçom, caixa, estoque, fidelidade e relatórios.',
      featureList: [
        'Cardápio na mesa por NFC ou QR Code, sem baixar app',
        'Pedidos ao vivo para cozinha, balcão e garçom',
        'Comanda por pessoa e conta dividida',
        'Cobrança na maquininha',
        'Caixa com fechamento de turno',
        'Estoque por ficha técnica',
        'Clube de fidelidade',
        'Relatórios',
      ],
      inLanguage: 'pt-BR',
      creator: { '@id': `${base}/#organizacao` },
      publisher: { '@id': `${base}/#organizacao` },
    })
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}

export function head(page) {
  const base = siteUrl()
  const url = `${base}${page.path}`
  const img = `${base}/og.png`
  const robots = page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'
  const lines = [
    `<meta charset="UTF-8" />`,
    `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />`,
    `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
    `<meta name="referrer" content="strict-origin-when-cross-origin" />`,
    `<meta name="theme-color" content="#000000" />`,
    `<script src="/theme.js"></script>`,
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
  ]
  if (base && !page.noindex) lines.push(`<link rel="canonical" href="${esc(url)}" />`)
  if (page.id === 'home') {
    if (filled(COMPANY.verificacao?.google)) lines.push(`<meta name="google-site-verification" content="${esc(COMPANY.verificacao.google)}" />`)
    if (filled(COMPANY.verificacao?.bing)) lines.push(`<meta name="msvalidate.01" content="${esc(COMPANY.verificacao.bing)}" />`)
  }
  lines.push(
    `<link rel="icon" href="/favicon.svg" type="image/svg+xml" />`,
    `<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Fablee" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`
  )
  if (base) lines.push(`<meta property="og:url" content="${esc(url)}" />`)
  lines.push(
    `<meta property="og:image" content="${esc(img)}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Fablee: mais que um nome." />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${esc(img)}" />`
  )
  if (!page.noindex) lines.push(`<script type="application/ld+json">${jsonLd(page, base).replace(/</g, '\\u003c')}</script>`)
  return lines.map((l) => `    ${l}`).join('\n')
}

export { PAGES }
