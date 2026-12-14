import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { readConsent, saveConsent, OPEN_EVENT } from '../lib/consent'

// Aviso de cookies. O site não usa cookies de rastreamento; o aviso informa isso
// e o que guardamos no navegador (só a preferência de tema e este aviso).
export default function CookieNotice({ delay = 0 }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let t
    if (!readConsent()?.visto) t = setTimeout(() => setOpen(true), delay)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => {
      clearTimeout(t)
      window.removeEventListener(OPEN_EVENT, reopen)
    }
  }, [delay])

  useEffect(() => {
    document.documentElement.classList.toggle('has-notice', open)
  }, [open])

  const close = () => {
    saveConsent({ visto: true, necessarios: true, medicao: false })
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          className="ck"
          role="region"
          aria-label="Aviso de cookies e privacidade"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p>
            <b>Sem cookies de rastreamento.</b> Este site não usa cookies, analytics nem anúncios. Guardamos no seu navegador só a
            preferência de tema, a leitura deste aviso e se você já viu a abertura.
          </p>
          <div className="ck-a">
            <a href="/cookies/">Política de cookies</a>
            <button type="button" className="btn ck-btn" onClick={close}>Entendi</button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
