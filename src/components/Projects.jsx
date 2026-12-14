import { useRef } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { CONTACT, TAPPUP_SCREENS } from '../lib/content'
import { PhoneDevice, SystemScreen } from './tappup/Devices'
import Symbol from './Symbol'

export default function Projects() {
  const root = useRef(null)
  const hz = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)

  useGSAP(
    () => {
      if (prefersReduced()) return
      // galeria: rolagem horizontal presa no desktop, arrastar no celular
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        hz.current.classList.add('pinned')
        const dist = () => track.current.scrollWidth - hz.current.clientWidth
        const tw = gsap.to(track.current, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.gal',
            start: 'top top',
            end: () => '+=' + dist(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (s) => (bar.current.style.transform = `scaleX(${s.progress})`),
          },
        })
        gsap.utils.toArray('.gc-im').forEach((im) =>
          gsap.fromTo(im, { scale: 0.9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im, containerAnimation: tw, start: 'left right', end: 'left 60%', scrub: true } })
        )
        return () => hz.current?.classList.remove('pinned')
      })
      mm.add('(max-width: 899px)', () => {
        const el = hz.current
        const upd = () => (bar.current.style.transform = `scaleX(${el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)})`)
        el.addEventListener('scroll', upd, { passive: true })
        return () => el.removeEventListener('scroll', upd)
      })
    },
    { scope: root }
  )

  // arrastar com o mouse quando não está preso
  const onPointerDown = (e) => {
    const el = hz.current
    if (e.pointerType !== 'mouse' || el.classList.contains('pinned')) return
    const x0 = e.clientX
    const s0 = el.scrollLeft
    el.style.scrollSnapType = 'none'
    const mv = (ev) => (el.scrollLeft = s0 - (ev.clientX - x0))
    const up = () => {
      window.removeEventListener('pointermove', mv)
      window.removeEventListener('pointerup', up)
      el.style.scrollSnapType = ''
    }
    window.addEventListener('pointermove', mv)
    window.addEventListener('pointerup', up)
  }

  return (
    <section id="projetos" className="projects" ref={root}>
      <div className="gal">
        <div className="wrap gal-h">
          <h3 className="gal-t">TappUP <span className="serif">por dentro</span></h3>
          <p className="mu hide-s">Role ou arraste para o lado</p>
        </div>
        <div className="hz" ref={hz} data-cursor="Arraste" onPointerDown={onPointerDown}>
          <div className="hz-t" ref={track}>
            {TAPPUP_SCREENS.map((s, i) => (
              <figure className="gc" key={s.title}>
                <div className={`gc-im gc-k-${s.kind}`}>
                  {s.kind === 'phones' ? (
                    <div className="gc-phones">
                      <PhoneDevice view="inicio" />
                      <PhoneDevice view="menu" />
                      <PhoneDevice view="comanda" />
                    </div>
                  ) : (
                    <SystemScreen name={s.kind} />
                  )}
                </div>
                <figcaption>
                  <h4><span className="mu">{String(i + 1).padStart(2, '0')}</span> {s.title}</h4>
                  <p className="mu">{s.text}</p>
                </figcaption>
              </figure>
            ))}
            <figure className="gc">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="gc-im cta-c" tabIndex={-1}>
                <Symbol className="cta-sym" />
                <strong>O próximo pode ser o seu.</strong>
                <span>Contar minha ideia</span>
              </a>
              <figcaption>
                <h4>Seu projeto</h4>
                <p className="mu">Vamos conversar.</p>
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="prog mu">
          <span>TappUP</span>
          <i><b ref={bar} /></i>
          <span>Seu projeto</span>
        </div>
      </div>
    </section>
  )
}
