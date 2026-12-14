// Rótulo de capítulo das seções ("Sobre", "TappUP"...), com número opcional
export default function Kicker({ n, children, className = '' }) {
  return (
    <p className={`kicker ${className}`}>
      {n && <b>{n}</b>}
      <i aria-hidden="true" />
      {children}
    </p>
  )
}
