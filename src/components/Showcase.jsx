import { useRef } from 'react'
import { Bell, Receipt, Nfc, Radio, Wallet } from 'lucide-react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { PROJECTS } from '../lib/content'
import SplitWords from './SplitWords'
import Symbol from './Symbol'
import { Browser, PhoneDevice } from './tappup/Devices'

const p = PROJECTS[0]

// Seção TappUP: o painel no navegador e, ao lado, o app do cliente no celular.
export default function Showcase() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.tp-h .wi', { yPercent: 115, duration: 1.3, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.tp-h', start: 'top 85%' } })
      gsap.from('.tp-intro > *', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.tp-intro', start: 'top 85%' } })
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899px)' }, (ctx) => {
        const { desktop } = ctx.conditions
        gsap.fromTo('.show', { scale: desktop ? 0.82 : 0.94, borderRadius: desktop ? 56 : 32 }, { scale: 1, borderRadius: desktop ? 28 : 22, ease: 'none', scrollTrigger: { trigger: '.show', start: 'top 95%', end: 'top 12%', scrub: true } })
        gsap.fromTo('.show .dv-browser', { yPercent: 10 }, { yPercent: -2, ease: 'none', scrollTrigger: { trigger: '.show', start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.fromTo('.show .dv-phone', { yPercent: 40, rotate: 8 }, { yPercent: 0, rotate: -3, ease: 'none', scrollTrigger: { trigger: '.show', start: 'top 85%', end: 'center 45%', scrub: 1 } })
        gsap.from('.fl', { scale: 0.6, opacity: 0, y: 30, duration: 1, stagger: 0.18, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.show', start: 'top 35%' } })
        gsap.utils.toArray('.fl').forEach((el, i) => gsap.to(el, { y: i % 2 ? 10 : -10, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5 }))
      })
      gsap.from('.tp-feats > div', { y: 40, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.tp-feats', start: 'top 88%' } })
    },
    { scope: root }
  )

  return (
    <section id="tappup" className="tp" ref={root}>
      <div className="wrap tp-top">
        <div className="tp-h-wrap">
          <span className="badge"><i className="live" aria-hidden="true" />{p.status}</span>
          <h2 className="tp-h"><SplitWords text="TappUP" /></h2>
        </div>
        <div className="tp-intro">
          <p className="tp-lead">{p.text}</p>
          <p className="mu">Nosso primeiro produto próprio. Para restaurantes, bares e cafeterias.</p>
        </div>
      </div>

      <div className="show-w">
        <div className="show" data-cursor="TappUP">
          <div className="show-bg" aria-hidden="true"><Symbol className="show-sym" /></div>
          <Browser name="dashboard" className="show-sys" />
          <PhoneDevice view="menu" className="show-mob" />
          <div className="fl fl-1"><em className="g"><Bell size={16} /></em><div><b>Novo pedido · Mesa 04</b><small>Ana · 2 itens</small></div></div>
          <div className="fl fl-2"><em className="o"><Receipt size={16} /></em><div><b>Mesa 30 pediu a conta</b><small>agora</small></div></div>
          <div className="fl fl-3"><em className="b"><Nfc size={16} /></em><div><b>Aproximou da plaquinha</b><small>sem baixar app</small></div></div>
        </div>
      </div>

      <div className="wrap tp-feats">
        <div><Nfc size={22} /><h4>Plaquinha na mesa</h4><p className="mu">O cliente aproxima o celular (NFC) ou lê o QR Code e o cardápio abre na hora.</p></div>
        <div><Radio size={22} /><h4>Tudo ao vivo</h4><p className="mu">O pedido aparece na cozinha, no balcão e no garçom no mesmo segundo.</p></div>
        <div><Wallet size={22} /><h4>Do pedido ao caixa</h4><p className="mu">Comanda por pessoa, conta dividida, maquininha, estoque e fidelidade.</p></div>
      </div>
    </section>
  )
}
