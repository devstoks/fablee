import { ArrowLeft } from 'lucide-react'

// Botão de volta para a página inicial, usado no topo das páginas internas
export default function HomeBack({ className = '' }) {
  return (
    <a className={`home-back ${className}`} href="/">
      <ArrowLeft size={18} aria-hidden="true" />
      Voltar ao início
    </a>
  )
}
