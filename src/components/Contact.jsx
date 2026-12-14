import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { CONTACT } from '../lib/content'
import SplitWords from './SplitWords'
import Magnetic from './Magnetic'
import Symbol from './Symbol'
import { ArrowRight } from 'lucide-react'
import NewTab from './NewTab'

export default function Contact() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.wi', { yPercent: 115, duration: 1.2, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: 'h2', start: 'top 85%' } })
      gsap.from('[data-up]', { y: 36, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: 'h2', start: 'top 75%' } })
      gsap.fromTo('.ct-sym', { rotate: -90, scale: 0.4 }, { rotate: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: true } })
    },
    { scope: root }
  )
  return (
    <section id="contato" className="contact inv tone-wine" ref={root}>
      <div className="contact-in">
        <Symbol className="ct-sym" />
        <h2>
          <SplitWords text="Tem uma ideia?" />
          <br />
          <span className="serif"><SplitWords text="Vamos tirar do papel." /></span>
        </h2>
        <p className="mu" data-up>Conte o que você quer criar. Respondemos com os próximos passos.</p>
        <div className="ctas" data-up>
          <Magnetic href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">
            Chamar no WhatsApp<NewTab />
          </Magnetic>
          <Magnetic href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn o">
            {CONTACT.instagramHandle}<NewTab />
          </Magnetic>
        </div>
        <a className="ct-start" href="/comecar/" data-up>
          <span className="ct-start-k">Prefere contar por aqui?</span>
          <span className="ct-start-t">Responda 5 perguntas rápidas <span className="serif">sobre a sua ideia</span></span>
          <span className="ct-start-b">Começar <ArrowRight size={18} aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  )
}
