import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { STEPS } from '../lib/content'
import Kicker from './Kicker'

export default function Process() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.utils.toArray('.st li').forEach((li) => {
        gsap.from(li.querySelector('.t span'), { yPercent: 105, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 88%' } })
        gsap.from(li.querySelectorAll('.n, .d'), { opacity: 0, y: 20, duration: 1, delay: 0.2, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 88%' } })
      })
    },
    { scope: root }
  )
  return (
    <section className="process inv" ref={root}>
      <div className="wrap">
        <Kicker>Processo</Kicker>
        <h2 className="pr-k">Como <span className="serif">trabalhamos</span></h2>
        <ol className="st">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="n mu">{i + 1}</span>
              <span className="t"><span>{t}</span></span>
              <span className="d mu">{d}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
