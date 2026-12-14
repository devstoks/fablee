import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { CONTACT } from '../lib/content'
import { byId } from '../site/pages'
import CompanyInfo from './CompanyInfo'
import NewTab from './NewTab'

const WORD = 'Fablee'
const LINKS = ['home', 'sobre', 'solucoes', 'projetos', 'tappup', 'contato']

export default function Footer() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.big span', { yPercent: 100, duration: 1.4, stagger: 0.05, ease: 'expo.out', scrollTrigger: { trigger: '.big', start: 'top 95%' } })
    },
    { scope: root }
  )
  return (
    <footer className="ftr" ref={root}>
      <div className="wrap ftr-tp mu">
        <span>© 2026 Fablee</span>
        <nav aria-label="Páginas do site">
          {LINKS.map((id) => (
            <a key={id} href={byId[id].path}>{id === 'home' ? 'Início' : byId[id].name}</a>
          ))}
        </nav>
        <div className="ftr-social">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Instagram<NewTab /></a>
          <a href={CONTACT.linktree} target="_blank" rel="noopener noreferrer">Linktree<NewTab /></a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp<NewTab /></a>
        </div>
      </div>
      <div className="big" aria-hidden="true">
        {WORD.split('').map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
      <div className="wrap mu ftr-legal"><CompanyInfo /></div>
      <p className="wrap ftr-tag mu">#MadeByFable</p>
    </footer>
  )
}
