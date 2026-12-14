import { PROJECTS } from '../lib/content'
import NewTab from './NewTab'

const p = PROJECTS.find((x) => x.id === 'tappup')

// Botão "Siga o TappUP" com o Instagram do produto (aparece só quando o link está preenchido em content.js)
export default function TappupInstagram({ className = '' }) {
  if (!p?.instagram) return null
  return (
    <a className={`tp-ig ${className}`} href={p.instagram} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span>Siga o TappUP {p.instagramHandle && <b>{p.instagramHandle}</b>}</span>
      <NewTab />
    </a>
  )
}
