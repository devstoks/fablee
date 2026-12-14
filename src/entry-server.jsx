// Usado só no build (scripts/prerender.mjs): gera o HTML de cada página para o Google e para a primeira pintura.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Solucoes from './pages/Solucoes'
import Projetos from './pages/Projetos'
import Tappup from './pages/Tappup'
import Contato from './pages/Contato'
import Comecar from './pages/Comecar'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

const PAGES = { home: Home, sobre: Sobre, solucoes: Solucoes, projetos: Projetos, tappup: Tappup, contato: Contato, comecar: Comecar, privacidade: Legal, termos: Legal, cookies: Legal, reembolso: Legal, 404: NotFound }

export function render(id) {
  const Page = PAGES[id]
  return renderToString(
    <StrictMode>
      <Page id={id} />
    </StrictMode>
  )
}
