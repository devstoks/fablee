import { useLayoutEffect, useRef, useState } from 'react'

// Renderiza uma tela no tamanho de design (w x h) e escala para caber no contêiner.
// Assim as telas são vetoriais e nítidas em qualquer tamanho.
export default function Screen({ w, h, className = '', children, label }) {
  const ref = useRef(null)
  const [k, setK] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  return (
    <div ref={ref} className={`tu-screen ${className}`} style={{ aspectRatio: `${w} / ${h}` }} role={label ? 'img' : undefined} aria-label={label}>
      <div className="tu-scale" style={{ width: w, height: h, transform: `scale(${k})`, visibility: k ? 'visible' : 'hidden' }} aria-hidden="true">
        {children}
      </div>
    </div>
  )
}
