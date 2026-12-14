// Símbolo da Fablee: oval inclinado com a semente dividida por uma curva em S.
// Versão vetorial aproximada. Troque pelo SVG oficial quando estiver pronto.
export default function Symbol({ className, title, strokeWidth = 3 }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g transform="rotate(-32 50 50)">
        <ellipse
          className="sym-ring"
          cx="50"
          cy="50"
          rx="42"
          ry="27"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          pathLength="1"
        />
        <path className="sym-a" d="M24 50C37 35 63 35 76 50C60 57 42 42 24 50Z" transform="translate(0 -1.6)" fill="currentColor" />
        <path className="sym-b" d="M24 50C42 42 60 57 76 50C63 65 37 65 24 50Z" transform="translate(0 1.6)" fill="currentColor" />
      </g>
    </svg>
  )
}
