import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './lib/fonts'
import './styles.css'
import './sections.css'
import './components/tappup/tappup.css'
import './legal/legal.css'
import './pages.css'
import { PAGE_LOADERS } from './pages'

const el = document.getElementById('root')
const id = el.dataset.page in PAGE_LOADERS ? el.dataset.page : '404'

PAGE_LOADERS[id]().then(({ default: Page }) => {
  const app = (
    <StrictMode>
      <Page id={id} />
    </StrictMode>
  )
  // No build, o HTML já vem pronto (pré-renderizado para o Google e para abrir rápido): o React só assume a página.
  // Se algo diferir (tema, abertura já vista), o React refaz a página no navegador sem erro para o visitante.
  if (el.firstElementChild) hydrateRoot(el, app, { onRecoverableError: () => {} })
  else createRoot(el).render(app)
})
