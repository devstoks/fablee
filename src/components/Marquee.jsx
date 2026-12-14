import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger, prefersReduced } from '../lib/gsap'
import { MARQUEE } from '../lib/content'
import Symbol from './Symbol'

export default function Marquee() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      const tw = gsap.to('.mq-t', { xPercent: -50, duration: 36, ease: 'none', repeat: -1 })
      // acelera com a velocidade da rolagem
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (s) => {
          const v = s.getVelocity()
          gsap.to(tw, {
            timeScale: (v < 0 ? -1 : 1) * (1 + Math.abs(v) / 350),
            duration: 0.2,
            overwrite: true,
            onComplete: () => gsap.to(tw, { timeScale: v < 0 ? -1 : 1, duration: 1 }),
          })
        },
      })
    },
    { scope: root }
  )
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="mq inv tone-rose" ref={root} aria-hidden="true">
      <div className="mq-t" aria-hidden="true">
        {items.map((t, i) => (
          <span key={i}>
            {t}
            <Symbol className="mq-sym" />
          </span>
        ))}
      </div>
    </div>
  )
}
