import { useEffect, useRef } from 'react'
import { gsap, isFinePointer, prefersReduced } from '../lib/gsap'

// Cursor personalizado. Só aparece com mouse.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!isFinePointer() || prefersReduced()) return
    document.body.classList.add('has-cursor')
    dot.current.style.display = 'block'
    ring.current.style.display = 'flex'
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.1 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.1 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
    }
    const over = (e) => {
      const tagged = e.target.closest('[data-cursor]')
      const link = e.target.closest('a,button')
      ring.current.classList.toggle('big', !!tagged)
      ring.current.classList.toggle('link', !!link && !tagged)
      label.current.textContent = tagged ? tagged.dataset.cursor : ''
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
    }
  }, [])

  return (
    <>
      <div className="cur" ref={dot} aria-hidden="true" />
      <div className="ring" ref={ring} aria-hidden="true">
        <span ref={label} />
      </div>
    </>
  )
}
