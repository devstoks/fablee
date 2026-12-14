import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { CAPABILITIES } from '../lib/content'
import SplitWords from './SplitWords'

export default function Capabilities() {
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
    <section id="criamos" className="caps" ref={root}>
      <div className="wrap">
        <div className="sec-h">
          <h2><SplitWords text="O que criamos" /></h2>
          <p className="mu">Do primeiro rascunho ao produto no ar. Desenho e desenvolvimento no mesmo time.</p>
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
