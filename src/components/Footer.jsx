import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { useScrollTo } from '../lib/lenis'
import { CONTACT, NAV } from '../lib/content'

const WORD = 'Fablee'

export default function Footer() {
  const root = useRef(null)
  const scrollTo = useScrollTo()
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
        <nav aria-label="Rodapé">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => { e.preventDefault(); scrollTo(n.href) }}>{n.label}</a>
          ))}
        </nav>
        <div className="ftr-social">
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={CONTACT.linktree} target="_blank" rel="noreferrer">Linktree</a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
      <div className="big" aria-hidden="true">
        {WORD.split('').map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
      <p className="wrap ftr-tag mu">#MadeByFable</p>
    </footer>
  )
}
