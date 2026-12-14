import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { LenisProvider } from './lib/lenis'
import { useTheme } from './lib/theme'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Footer from './components/Footer'
import MobileCta from './components/MobileCta'
import CookieNotice from './components/CookieNotice'
import { markIntroSeen } from './lib/intro'

// Estrutura comum de todas as páginas: cabeçalho, conteúdo, rodapé, barra do celular e aviso de cookies.
export default function Shell({ page, intro = false, children }) {
  const [theme, toggleTheme] = useTheme()
  // igual no servidor e no navegador (evita diferença na hidratação); o Loader pula a animação se já foi vista
  const withIntro = intro
  const [ready, setReady] = useState(!withIntro)
  const [loading, setLoading] = useState(withIntro)

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  const done = useCallback(() => {
    setReady(true)
    markIntroSeen()
  }, [])
  const hidden = useCallback(() => setLoading(false), [])

  return (
    <LenisProvider paused={loading}>
      {loading && <Loader onDone={done} onHidden={hidden} />}
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Cursor />
      <Header page={page} intro={withIntro} ready={ready} theme={theme} onTheme={toggleTheme} />
      <main id="conteudo" tabIndex={-1}>
        {typeof children === 'function' ? children(ready) : children}
      </main>
      <Footer />
      <MobileCta />
      {ready && <CookieNotice delay={withIntro ? 1600 : 900} />}
    </LenisProvider>
  )
}
