// Configuração da hospedagem, gerada a partir de src/site/pages.js e do domínio:
// cabeçalhos de segurança e cache, redirecionamentos 301 e www -> domínio principal.
// Vercel lê vercel.json (raiz do projeto). Netlify e Cloudflare Pages leem _headers e _redirects (dentro de dist).
import { REDIRECTS } from '../src/site/pages.js'
import { CSP, siteUrl } from './seo.mjs'

const CSP_HTTP = CSP.replace("form-action 'none'", "form-action 'none'; frame-ancestors 'none'")

export const SECURITY = [
  ['Content-Security-Policy', CSP_HTTP],
  ['Strict-Transport-Security', 'max-age=31536000; includeSubDomains'],
  ['X-Content-Type-Options', 'nosniff'],
  ['X-Frame-Options', 'DENY'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ['Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()'],
  ['Cross-Origin-Opener-Policy', 'same-origin'],
]
// arquivos com nome versionado (hash) podem ficar em cache por 1 ano; imagens e ícones, 1 semana
const LONG = 'public, max-age=31536000, immutable'
const WEEK = 'public, max-age=604800'
const CACHE = [
  ['/assets/*', LONG],
  ['/tappup/*', WEEK],
  ['/og.png', WEEK],
  ['/logo.png', WEEK],
  ['/favicon.svg', WEEK],
  ['/favicon-32.png', WEEK],
  ['/apple-touch-icon.png', WEEK],
  ['/icon-192.png', WEEK],
  ['/icon-512.png', WEEK],
]

const hostOf = (u) => u.replace(/^https?:\/\//, '')

export function vercelJson() {
  const base = siteUrl()
  const redirects = REDIRECTS.map(([source, destination]) => ({ source, destination, statusCode: 301 }))
  if (base) {
    const host = hostOf(base)
    const other = host.startsWith('www.') ? host.slice(4) : `www.${host}`
    redirects.unshift({ source: '/:path*', has: [{ type: 'host', value: other }], destination: `${base}/:path*`, statusCode: 301 })
  }
  return {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    trailingSlash: true,
    redirects,
    headers: [
      { source: '/(.*)', headers: SECURITY.map(([key, value]) => ({ key, value })) },
      ...CACHE.map(([src, value]) => ({ source: src.replace('/*', '/(.*)'), headers: [{ key: 'Cache-Control', value }] })),
    ],
  }
}

export function netlifyHeaders() {
  const all = `/*\n${SECURITY.map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n`
  const cache = CACHE.map(([p, v]) => `${p}\n  Cache-Control: ${v}\n`).join('\n')
  return `# Gerado no build (scripts/hosting.mjs). Netlify e Cloudflare Pages.\n${all}\n${cache}`
}

export function netlifyRedirects() {
  const base = siteUrl()
  const lines = ['# Gerado no build (scripts/hosting.mjs). Endereços antigos -> página certa.']
  if (base) {
    const host = hostOf(base)
    const other = host.startsWith('www.') ? host.slice(4) : `www.${host}`
    lines.push(`https://${other}/*  ${base}/:splat  301!`, `http://${other}/*  ${base}/:splat  301!`)
  }
  lines.push(...REDIRECTS.map(([from, to]) => `${from}  ${to}  301`))
  return lines.join('\n') + '\n'
}
