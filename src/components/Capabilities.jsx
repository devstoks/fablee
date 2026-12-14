import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { CAPABILITIES } from '../lib/content'
import SplitWords from './SplitWords'
import Kicker from './Kicker'

export default function Capabilities({ more = false, as: H = 'h2', title = 'O que criamos' }) {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.sec-h .wi', { yPercent: 115, duration: 1.2, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.sec-h', start: 'top 85%' } })
      gsap.utils.toArray('.cap').forEach((row) => {
        gsap.from(row.querySelector('.cap-t span'), { yPercent: 110, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 88%' } })
        gsap.from(row.querySelectorAll('.cap-n, .cap-d, .cap-tag'), { opacity: 0, y: 20, duration: 1, delay: 0.15, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 88%' } })
        gsap.from(row, { '--line': 0, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: row, start: 'top 92%' } })
      })
    },
    { scope: root }
  )

  return (
    <section id="criamos" className="caps inv" ref={root}>
      <div className="wrap">
        <Kicker>Soluções</Kicker>
        <div className="sec-h">
          <H><SplitWords text={title} /></H>
          <div className="sec-h-r">
            <p className="mu">Três frentes, do primeiro rascunho à versão que as pessoas usam.</p>
            {more && <a className="more" href="/solucoes/">Ver soluções <ArrowRight size={18} aria-hidden="true" /></a>}
          </div>
        </div>
        <ul className="cap-list">
          {CAPABILITIES.map((c) => (
            <li className="cap" key={c.n}>
              <span className="cap-n mu">{c.n}</span>
              <span className="cap-t"><span>{c.title}</span></span>
              <span className="cap-d mu">{c.text}</span>
              <span className="cap-tag">{c.tag}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
