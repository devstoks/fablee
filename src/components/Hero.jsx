import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { gsap, useGSAP, prefersReduced, isFinePointer } from '../lib/gsap'
import { useScrollTo } from '../lib/lenis'
import { CONTACT } from '../lib/content'
import Magnetic from './Magnetic'

const WORD = 'Fablee'
const CAPS = 'MAIS QUE UM NOME.'

// Hero no espírito do cartão da marca: o nome ao centro, uma linha fina e a frase em caixa alta espaçada.
export default function Hero({ ready }) {
  const root = useRef(null)
  const scrollTo = useScrollTo()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.4)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const left = useTransform(sx, (v) => `${v * 100}%`)
  const top = useTransform(sy, (v) => `${v * 100}%`)

  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.set('.hw-l', { yPercent: 110, rotate: 6 })
      gsap.set('.h-line', { scaleX: 0 })
      gsap.set('.h-caps span', { opacity: 0, y: 12 })
      gsap.set('[data-intro]', { opacity: 0, y: 24 })
      if (!ready) return
      gsap
        .timeline({ delay: 0.1 })
        .to('.hw-l', { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.05, ease: 'expo.out' })
        .to('.h-line', { scaleX: 1, duration: 1.2, ease: 'expo.inOut' }, '-=1')
        .to('.h-caps span', { opacity: 1, y: 0, duration: 0.8, stagger: 0.025, ease: 'power3.out' }, '-=0.7')
        .to('[data-intro]', { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, '-=0.6')

      gsap.to('.h-word', { yPercent: 18, scale: 0.92, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.h-sub', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '60% top', scrub: true } })
    },
    { scope: root, dependencies: [ready] }
  )

  return (
    <section
      id="topo"
      className="hero2"
      ref={root}
      onPointerMove={(e) => {
        if (!isFinePointer()) return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
    >
      <motion.div className="h-glow" style={{ left, top }} aria-hidden="true" />
      <p className="eyebrow" data-intro>
        <span className="live" aria-hidden="true" /> TappUP em lançamento
      </p>
      <h1 className="h-word" aria-label="Fablee">
        {WORD.split('').map((c, i) => (
          <span className="hw" key={i} aria-hidden="true">
            <span className="hw-l">{c}</span>
          </span>
        ))}
      </h1>
      <div className="h-sub">
        <i className="h-line" aria-hidden="true" />
        <p className="h-caps" aria-label={CAPS}>
          {CAPS.split('').map((c, i) => (
            <span key={i} aria-hidden="true">{c === ' ' ? ' ' : c}</span>
          ))}
        </p>
        <p className="lead mu" data-intro>Sistemas, aplicativos e sites sob medida. Do rascunho ao produto no ar.</p>
        <div className="ctas" data-intro>
          <Magnetic href="#tappup" className="btn" onClick={(e) => { e.preventDefault(); scrollTo('#tappup') }}>
            Conhecer o TappUP
          </Magnetic>
          <Magnetic href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn o">
            Fale com a gente
          </Magnetic>
        </div>
      </div>
      <div className="scroll-ind mu" data-intro aria-hidden="true"><span>Role</span><i /></div>
    </section>
  )
}
