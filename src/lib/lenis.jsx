import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReduced } from './gsap'

const LenisCtx = createContext({ current: null })

export function LenisProvider({ children, paused = false }) {
  const ref = useRef(null)
  const pausedRef = useRef(paused)
  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    if (prefersReduced()) return
    // syncTouch desligado: no celular a rolagem continua nativa (mais fluida e previsível)
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
    ref.current = lenis
    if (pausedRef.current) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      ref.current = null
    }
  }, [])

  // trava a rolagem suave enquanto pausado (ex.: durante o loading)
  useEffect(() => {
    if (paused) ref.current?.stop()
    else ref.current?.start()
  }, [paused])

  return <LenisCtx.Provider value={ref}>{children}</LenisCtx.Provider>
}

export const useLenis = () => useContext(LenisCtx)

// Rola até uma âncora usando Lenis quando disponível
export function useScrollTo() {
  const lenis = useLenis()
  return (href) => {
    const el = document.querySelector(href)
    if (!el) return
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.6, offset: href === '#topo' ? 0 : -72 })
    else el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' })
  }
}

export function useMediaQuery(q) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}
