import { useRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { SOLUTIONS } from '../lib/content'

// Página Soluções: uma faixa por frente de trabalho
export default function Solutions() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.utils.toArray('.so').forEach((row) => {
        gsap.from(row.querySelectorAll('.so-n, .so-h, .so-b > *'), { y: 40, opacity: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 85%' } })
      })
    },
    { scope: root }
  )
  return (
    <div className="sols wrap" ref={root}>
      {SOLUTIONS.map((s, i) => (
        <section className="so" id={s.id} key={s.id} aria-labelledby={`so-${s.id}`}>
          <span className="so-n mu">{String(i + 1).padStart(2, '0')}</span>
          <h2 className="so-h" id={`so-${s.id}`}>
            {s.title} <span className="serif">{s.accent}</span>
          </h2>
          <div className="so-b">
            <p className="so-lead">{s.lead}</p>
            <ul>
              {s.items.map((it) => (
                <li key={it}><Check size={18} aria-hidden="true" /> {it}</li>
              ))}
            </ul>
            {s.example && (
              <a className="more" href={s.example.href}>{s.example.text} <ArrowRight size={18} aria-hidden="true" /></a>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
