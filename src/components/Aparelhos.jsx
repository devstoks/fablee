import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { DEVICES } from '../lib/content'
import Kicker from './Kicker'
import SplitWords from './SplitWords'
import { Laptop, Tablet, PhoneDevice, PosDevice } from './tappup/Devices'

// "1 sistema, vários aparelhos": os aparelhos se juntam ao rolar e um pedido aparece em todos ao mesmo tempo.
export default function Aparelhos() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.set('.dv-stage .tu-toast', { opacity: 0, y: -30 })
      const build = (tl) =>
        tl
          .from('.ds-laptop', { y: 120, opacity: 0, scale: 0.9, duration: 1 })
          .from('.ds-salao', { x: -160, y: 60, opacity: 0, rotate: -6, duration: 1 }, '-=0.6')
          .from('.ds-cozinha', { x: 160, y: -40, opacity: 0, rotate: 6, duration: 1 }, '-=0.8')
          .from('.ds-phone', { y: 220, opacity: 0, rotate: 10, duration: 1 }, '-=0.7')
          .from('.ds-pos', { y: 160, opacity: 0, rotate: -12, duration: 1 }, '-=0.8')
          .from('.ds-tag', { opacity: 0, scale: 0.8, y: 14, stagger: 0.1, duration: 0.6 }, '-=0.6')
          .to('.ap-ping', { opacity: 1, scale: 1, duration: 0.4 })
          .to('.ap-ping', { scale: 3, opacity: 0, duration: 0.8 })
          .to('.dv-stage .tu-toast', { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(1.8)' }, '-=0.8')
          .from('.ap-cap', { opacity: 0, y: 20, duration: 0.6 }, '<')

      gsap.from('.ap-h .wi', { yPercent: 115, duration: 1.3, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.ap-h', start: 'top 85%' } })
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        build(gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: '.ap-pin', start: 'top top', end: '+=1400', pin: true, scrub: 1 } }))
      })
      mm.add('(max-width: 899px)', () => {
        build(gsap.timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: '.dv-stage', start: 'top 70%' } }))
      })
      gsap.from('.ap-list li', { y: 30, opacity: 0, stagger: 0.06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.ap-list', start: 'top 88%' } })
    },
    { scope: root }
  )

  return (
    <section className="ap inv tone-wine" ref={root}>
      <div className="ap-pin">
        <div className="wrap ap-top">
          <div>
            <Kicker>TappUP · Aparelhos</Kicker>
            <h2 className="ap-h">
              <SplitWords text="1 sistema." />
              <br />
              <span className="serif"><SplitWords text="Vários aparelhos." /></span>
            </h2>
          </div>
          <p className="mu">Computador, tablet, tela da cozinha, celular do cliente e maquininha. Tudo conectado, sem instalar nada.</p>
        </div>
        <div className="dv-stage">
          <span className="ap-ping" aria-hidden="true" />
          <Laptop name="dashboard" toast className="ds ds-laptop" />
          <Tablet name="salao" toast compact className="ds ds-salao" />
          <Tablet name="cozinha" toast className="ds ds-cozinha" />
          <PhoneDevice view="comanda" className="ds ds-phone" />
          <PosDevice className="ds ds-pos" />
          <span className="ds-tag t1">Dono · computador</span>
          <span className="ds-tag t2">Garçom · tablet</span>
          <span className="ds-tag t3">Cozinha · tela</span>
          <span className="ds-tag t4">Cliente · celular</span>
          <span className="ds-tag t5">Caixa · maquininha</span>
        </div>
        <p className="ap-cap mu">O pedido feito na mesa aparece na hora em todos os aparelhos. Telas ilustrativas com dados fictícios.</p>
      </div>
      <ul className="wrap ap-list">
        {DEVICES.map(([who, dev, t]) => (
          <li key={who}>
            <b>{who}</b>
            <span className="mu">{dev}</span>
            <p className="mu">{t}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
