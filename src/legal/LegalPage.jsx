import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { DOCS, ORDER } from './docs'
import { COMPANY, missing } from '../lib/company'
import Symbol from '../components/Symbol'
import CookieNotice from '../components/CookieNotice'
import SiteFooterLegal from './SiteFooterLegal'

const slug = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default function LegalPage({ page }) {
  const doc = DOCS[page] || DOCS.privacidade
  const [theme] = useState(() => {
    try {
      return localStorage.getItem('fablee-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const incomplete = ['razaoSocial', 'cnpj', 'endereco', 'email', 'encarregado', 'foro'].some((k) => missing(COMPANY[k]))

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="lg-hdr">
        <a href="/" className="logo" aria-label="Fablee, voltar ao início">
          <Symbol className="logo-sym" />
          <span>Fablee</span>
        </a>
        <a href="/" className="pill lg-back"><ArrowLeft size={16} aria-hidden="true" /> Voltar ao início</a>
      </header>
      <div className="lg wrap">
        <nav className="lg-nav" aria-label="Documentos legais">
          <ul>
            {ORDER.map(([k, t]) => (
              <li key={k}>
                <a href={`/${k}/`} aria-current={k === page ? 'page' : undefined}>{t}</a>
              </li>
            ))}
          </ul>
        </nav>
        <main id="conteudo" className="lg-main" tabIndex={-1}>
          {incomplete && (
            <p className="lg-warn" role="note">
              Documento em revisão: alguns dados da empresa ainda serão informados.
            </p>
          )}
          <p className="mu lg-date">Última atualização: {COMPANY.atualizadoEm}</p>
          <h1>{doc.title}</h1>
          <p className="lg-intro">{doc.intro}</p>
          <nav className="lg-toc" aria-label="Nesta página">
            <p className="mu">Nesta página</p>
            <ol>
              {doc.sections.map(([t]) => (
                <li key={t}><a href={`#${slug(t)}`}>{t}</a></li>
              ))}
            </ol>
          </nav>
          {doc.sections.map(([t, body], i) => (
            <section key={t} id={slug(t)} aria-labelledby={`h-${slug(t)}`}>
              <h2 id={`h-${slug(t)}`}><span className="mu">{String(i + 1).padStart(2, '0')}</span> {t}</h2>
              {body}
            </section>
          ))}
        </main>
      </div>
      <SiteFooterLegal />
      <CookieNotice delay={400} />
    </>
  )
}
