import { useRef } from 'react'
import { ArrowUpRight, MessageCircle, Link2 } from 'lucide-react'

function Instagram({ size = 22, strokeWidth = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { CONTACT } from '../lib/content'
import SplitWords from './SplitWords'
import Kicker from './Kicker'
import NewTab from './NewTab'

const LINKS = [
  { href: CONTACT.instagram, Icon: Instagram, name: 'Instagram', handle: CONTACT.instagramHandle, text: 'Bastidores, projetos e lançamentos.' },
  { href: '/comecar/', internal: true, Icon: MessageCircle, name: 'WhatsApp', handle: 'Fale com a gente', text: '5 perguntas rápidas e a conversa já começa completa.' },
  { href: CONTACT.linktree, Icon: Link2, name: 'Linktree', handle: 'linktr.ee/fablee.co', text: 'Todos os nossos links num lugar só.' },
]

// Onde nos encontrar: Instagram, WhatsApp e Linktree.
export default function Find() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.fd-h .wi', { yPercent: 115, duration: 1.2, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.fd-h', start: 'top 85%' } })
      gsap.utils.toArray('.fd-row').forEach((row) => {
        gsap.from(row, { '--line': 0, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: row, start: 'top 92%' } })
        gsap.from(row.querySelector('.fd-name span'), { yPercent: 110, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 90%' } })
        gsap.from(row.querySelectorAll('.fd-ic, .fd-meta, .fd-go'), { opacity: 0, y: 16, duration: 1, delay: 0.15, stagger: 0.05, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 90%' } })
      })
    },
    { scope: root }
  )
  return (
    <section id="encontrar" className="fd" ref={root}>
      <div className="wrap">
        <Kicker>Redes</Kicker>
        <div className="sec-h">
          <h2 className="fd-h"><SplitWords text="Onde nos" /> <span className="serif"><SplitWords text="encontrar" /></span></h2>
          <p className="mu">Siga, chame ou veja todos os nossos links.</p>
        </div>
        <ul className="fd-list">
          {LINKS.map(({ href, internal, Icon, name, handle, text }) => (
            <li key={name}>
              <a className="fd-row" href={href} {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                <span className="fd-ic" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
                <span className="fd-name"><span>{name}</span></span>
                <span className="fd-meta"><b>{handle}</b><small className="mu">{text}</small></span>
                <span className="fd-go" aria-hidden="true"><ArrowUpRight size={24} /></span>
                {!internal && <NewTab />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
