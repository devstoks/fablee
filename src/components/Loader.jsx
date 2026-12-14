import { useEffect, useRef } from 'react'
import { animate, stagger, useAnimate } from 'motion/react'
import { prefersReduced } from '../lib/gsap'
import { introSeen } from '../lib/intro'

const WORD = 'Fablee'
const RING = 'FABLEE • CARREGANDO • FABLEE • CARREGANDO • '

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const pageLoaded = () =>
  Promise.all([
    document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true })),
    document.fonts ? document.fonts.ready : Promise.resolve(),
  ])

// Tela de carregamento em Motion:
// 1. anel de texto girando em 3D com o contador ao centro (até a página carregar)
// 2. o anel se fecha e surge uma faixa metálica com "Fablee" entrando com rastro de movimento
// 3. a faixa toma a tela e se abre para a página
export default function Loader({ onDone, onHidden }) {
  const [scope, run] = useAnimate()
  const num = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    // trava a rolagem durante todo o loading (roda, toque e teclado)
    const block = (e) => e.preventDefault()
    const keys = (e) => ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'].includes(e.key) && e.preventDefault()
    const lock = () => {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
      document.documentElement.classList.add('lock')
      window.addEventListener('wheel', block, { passive: false })
      window.addEventListener('touchmove', block, { passive: false })
      window.addEventListener('keydown', keys)
    }
    const unlock = () => {
      document.documentElement.classList.remove('lock')
      window.removeEventListener('wheel', block)
      window.removeEventListener('touchmove', block)
      window.removeEventListener('keydown', keys)
    }
    const finish = () => {
      if (done.current) return
      done.current = true
      onDone()
    }
    if (prefersReduced() || introSeen()) {
      finish()
      onHidden?.()
      return
    }
    lock()
    let alive = true
    // desfoque (blur) é pesado no celular: lá o movimento usa só posição e opacidade
    const soft = window.matchMedia('(pointer: fine) and (min-width: 900px)').matches
    const blur = (px) => (soft ? `blur(${px}px)` : 'blur(0px)')
    const dx = soft ? 140 : 56
    const setNum = (v) => num.current && (num.current.textContent = String(Math.round(v)).padStart(2, '0'))

    ;(async () => {
      // 1. anel + contador
      const spinA = run('.ld-ring-a svg', { rotate: [0, 360] }, { duration: 9, ease: 'linear', repeat: Infinity })
      const spinB = run('.ld-ring-b svg', { rotate: [360, 0] }, { duration: 12, ease: 'linear', repeat: Infinity })
      run('.ld-rings', { opacity: [0, 1], scale: [0.6, 1] }, { duration: 1, ease: [0.16, 1, 0.3, 1] })
      run('.ld-count', { opacity: [0, 1], filter: [blur(10), 'blur(0px)'] }, { duration: 0.8, delay: 0.2 })
      const slow = animate(0, 86, { duration: 1.9, ease: [0.3, 0, 0.2, 1], onUpdate: setNum })
      await Promise.all([pageLoaded(), wait(1900)])
      slow.stop()
      await animate(Number(num.current?.textContent || 86), 100, { duration: 0.45, ease: 'easeOut', onUpdate: setNum })
      if (!alive) return

      // 2. anel se fecha, faixa metálica abre com o nome
      spinA.speed = 4
      spinB.speed = 4
      run('.ld-count', { opacity: 0, scale: 0.8, filter: blur(12) }, { duration: 0.4 })
      await run('.ld-rings', { scale: 0.15, opacity: 0 }, { duration: 0.6, ease: [0.7, 0, 0.84, 0] })
      spinA.stop()
      spinB.stop()
      await run('.ld-band', { scaleY: [0, 1] }, { duration: 0.7, ease: [0.76, 0, 0.24, 1] })
      run('.ld-shine', { x: ['-120%', '120%'] }, { duration: 1.3, ease: 'easeInOut' })
      await run(
        '.ld-l',
        { x: [dx, 0], opacity: [0, 1], scaleX: [2.2, 1], filter: [blur(16), 'blur(0px)'] },
        { duration: 0.9, delay: stagger(0.06), ease: [0.16, 1, 0.3, 1] }
      )
      await run('.ld-tag', { opacity: [0, 1], y: [10, 0] }, { duration: 0.5 })
      await wait(300)
      if (!alive) return

      // 3. nome sai com rastro, faixa toma a tela e abre para a página
      run('.ld-l', { x: -dx, opacity: 0, scaleX: 2, filter: blur(14) }, { duration: 0.5, delay: stagger(0.03), ease: [0.7, 0, 0.84, 0] })
      run('.ld-tag', { opacity: 0 }, { duration: 0.3 })
      await run('.ld-band', { scaleY: 6 }, { duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.15 })
      finish()
      await run(scope.current, { clipPath: ['inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'] }, { duration: 0.9, ease: [0.76, 0, 0.24, 1] })
      unlock()
      onHidden?.()
    })()

    return () => {
      alive = false
      unlock()
    }
  }, [onDone, onHidden, run, scope])

  return (
    <div className="ld" ref={scope} aria-hidden="true">
      <div className="ld-rings">
        <Ring className="ld-ring-a" />
        <Ring className="ld-ring-b" />
      </div>
      <div className="ld-count">
        <span ref={num}>00</span>
        <small>%</small>
      </div>
      <div className="ld-band">
        <i className="ld-shine" />
      </div>
      <div className="ld-word">
        <p className="ld-name">
          {WORD.split('').map((c, i) => (
            <span className="ld-l" key={i}>{c}</span>
          ))}
        </p>
        <p className="ld-tag">Toda boa ideia tem uma história.</p>
      </div>
    </div>
  )
}

function Ring({ className }) {
  return (
    <div className={`ld-ring ${className}`}>
      <svg viewBox="0 0 400 400">
        <defs>
          <path id={`p-${className}`} d="M200,200 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0" />
        </defs>
        <text>
          <textPath href={`#p-${className}`} textLength="1000" lengthAdjust="spacing">{RING}</textPath>
        </text>
      </svg>
    </div>
  )
}
