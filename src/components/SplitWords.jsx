import { Fragment } from 'react'

// Divide um texto em palavras com máscara, para animar com GSAP (.wi)
export default function SplitWords({ text, className = '' }) {
  const words = text.split(/\s+/)
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className={`w ${className}`}>
        <span className="wi">{w}</span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </Fragment>
  ))
}
