import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CONTACT } from '../lib/content'

// Barra fixa no celular: aparece depois do topo e some na seção de contato.
export default function MobileCta() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => {
      const contact = document.getElementById('contato')
      const nearContact = contact && contact.getBoundingClientRect().top < window.innerHeight * 0.9
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearContact)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="mcta"
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>Tem uma ideia?</span>
          <b>Fale com a gente</b>
          <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
