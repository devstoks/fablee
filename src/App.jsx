import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { LenisProvider } from './lib/lenis'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Showcase from './components/Showcase'
import Marquee from './components/Marquee'
import About from './components/About'
import Aparelhos from './components/Aparelhos'
import Process from './components/Process'
import Capabilities from './components/Capabilities'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Find from './components/Find'
import Footer from './components/Footer'
import MobileCta from './components/MobileCta'

const getTheme = () => {
  try {
    return localStorage.getItem('fablee-theme') || 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState(getTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#fff' : '#000')
    try {
      localStorage.setItem('fablee-theme', theme)
    } catch {
      /* sem armazenamento */
    }
  }, [theme])

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  const done = useCallback(() => setReady(true), [])
  const hidden = useCallback(() => setLoading(false), [])

  return (
    <LenisProvider paused={loading}>
      {loading && <Loader onDone={done} onHidden={hidden} />}
      <Cursor />
      <Header ready={ready} theme={theme} onTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Capabilities />
        <Showcase />
        <Aparelhos />
        <Projects />
        <Process />
        <Contact />
        <Find />
      </main>
      <Footer />
      <MobileCta />
    </LenisProvider>
  )
}
