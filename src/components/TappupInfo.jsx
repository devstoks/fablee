import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { TAPPUP_FLOW, TAPPUP_ROLES } from '../lib/content'
import Kicker from './Kicker'

// Página do TappUP: como funciona na mesa
export function TappupFlow() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.fw li', { y: 50, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.fw', start: 'top 85%' } })
    },
    { scope: root }
  )
  return (
    <section className="fw-s inv" ref={root} aria-labelledby="fw-h">
      <div className="wrap">
      <Kicker>Passo a passo</Kicker>
      <h2 id="fw-h" className="fw-h">Como funciona <span className="serif">na mesa</span></h2>
      <ol className="fw">
        {TAPPUP_FLOW.map(([t, d], i) => (
          <li key={t}>
            <span className="mu">{String(i + 1).padStart(2, '0')}</span>
            <h3>{t}</h3>
            <p className="mu">{d}</p>
          </li>
        ))}
      </ol>
      </div>
    </section>
  )
}

// Página do TappUP: o que cada pessoa da casa usa
export function TappupRoles() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.rl-card', { y: 50, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.rl', start: 'top 85%' } })
    },
    { scope: root }
  )
  return (
    <section className="rl-s inv tone-rose" ref={root} aria-labelledby="rl-h">
      <div className="wrap">
      <Kicker>Quem usa</Kicker>
      <h2 id="rl-h" className="fw-h">Para cada pessoa <span className="serif">da casa</span></h2>
      <div className="rl">
        {TAPPUP_ROLES.map((r) => (
          <div className="rl-card" key={r.who}>
            <p className="mu">{r.where}</p>
            <h3>{r.who}</h3>
            <ul>
              {r.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
      </div>
    </section>
  )
}
