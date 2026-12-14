import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { gsap, prefersReduced } from '../lib/gsap'
import { useLenis, useScrollTo } from '../lib/lenis'
import { CONTACT } from '../lib/content'
import { MENU, byId } from '../site/pages'
import Symbol from './Symbol'

const ease = [0.76, 0, 0.24, 1]

export default function Header({ page = 'home', intro = false, ready, theme, onTheme }) {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lenis = useLenis()
  const scrollTo = useScrollTo()
  const ref = useRef(null)
  const btn = useRef(null)
  const menuRef = useRef(null)
  const wasOpen = useRef(false)

  // aparece depois da abertura (só na página inicial)
  useEffect(() => {
    if (!intro || !ready || prefersReduced()) return
    gsap.fromTo(ref.current, { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.5 })
  }, [intro, ready])

  // esconde ao rolar para baixo, mostra ao rolar para cima
  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setHidden(y > 160 && y > last + 2 ? true : y < last - 2 ? false : (h) => h)
      last = y
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // trava a rolagem com o menu aberto
  useEffect(() => {
    if (open) lenis.current?.stop()
    else lenis.current?.start()
    document.documentElement.classList.toggle('menu-lock', open)
    // foco: entra no menu ao abrir, fica preso nele (Tab) e volta ao botão ao fechar
    if (open) {
      wasOpen.current = true
      setTimeout(() => menuRef.current?.querySelector('a')?.focus(), 60)
    } else if (wasOpen.current) {
      wasOpen.current = false
      btn.current?.focus()
    }
    const esc = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && open && menuRef.current) {
        const f = [btn.current, ...menuRef.current.querySelectorAll('a, button')].filter(Boolean)
        const i = f.indexOf(document.activeElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
      }
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open, lenis])

  // página atual (o TappUP fica dentro de Projetos)
  const current = (id) => id === page || byId[page]?.parent === id
  // o logo leva ao início; se já estiver nele, só sobe até o topo
  const toTop = (e) => {
    if (!document.getElementById('topo')) return
    e.preventDefault()
    scrollTo('#topo')
  }

  return (
    <>
      <header ref={ref} className={`hdr ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
        <a href="/" className="logo" onClick={toTop} aria-label="Fablee, página inicial">
          <Symbol className="logo-sym" />
          <span>Fablee</span>
        </a>
        <div className="hdr-r">
          <button className="pill hide-s" type="button" onClick={onTheme}>
            <i className="theme-dot" aria-hidden="true" />
            <span>{theme === 'light' ? 'Versão preta' : 'Versão branca'}</span>
          </button>
          <a href="/contato/" className="pill hide-s" aria-current={page === 'contato' ? 'page' : undefined}>Fale com a gente</a>
          <button
            ref={btn}
            className="pill menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="burger" aria-hidden="true"><i /><i /></span>
            <span>{open ? 'Fechar' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="menu"
            className="menu inv"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease }}
          >
            <nav>
              {MENU.map((n, i) => (
                <a key={n.id} href={n.path} aria-current={current(n.id) ? 'page' : undefined} onClick={() => setOpen(false)}>
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-110%' }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}
                  >
                    <small>{String(i + 1).padStart(2, '0')}</small>
                    {n.name}
                  </motion.span>
                </a>
              ))}
            </nav>
            <motion.div
              className="menu-ft"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <button className="pill pill-inv" type="button" onClick={onTheme}>
                <i className="theme-dot" aria-hidden="true" />
                <span>{theme === 'light' ? 'Versão preta' : 'Versão branca'}</span>
              </button>
              <div className="menu-links">
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp<span className="sr-only"> (abre em nova aba)</span></a>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Instagram<span className="sr-only"> (abre em nova aba)</span></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
