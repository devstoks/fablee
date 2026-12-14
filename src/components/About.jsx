import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { ABOUT } from '../lib/content'
import SplitWords from './SplitWords'
import Kicker from './Kicker'

const TEXT = 'Toda boa ideia tem uma história. A gente constrói o que vem depois.'

export default function About({ more = false }) {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.fromTo('.sw', { opacity: 0.14 }, { opacity: 1, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 70%', end: 'bottom 80%', scrub: true } })
      gsap.from('.ab-h .wi', { yPercent: 115, duration: 1.2, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.ab-h', start: 'top 85%' } })
      gsap.from('.ab-p p', { y: 40, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.ab-p', start: 'top 80%' } })
      gsap.utils.toArray('.pr').forEach((el, i) => {
        gsap.from(el, { y: 60, opacity: 0, duration: 1.2, delay: i * 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.prs', start: 'top 85%' } })
      })
    },
    { scope: root }
  )
  return (
    <div id="sobre" ref={root}>
      <section className="manifesto inv">
        <h2>
          {TEXT.split(' ').map((w, i) => (
            <span className={`sw ${w === 'história.' || w === 'depois.' ? 'serif' : ''}`} key={i}>{w} </span>
          ))}
        </h2>
      </section>
      <section className="about wrap">
        <Kicker>Sobre a Fablee</Kicker>
        <div className="ab-grid">
          <h2 className="ab-h"><SplitWords text="Quem" /> <span className="serif"><SplitWords text="somos" /></span></h2>
          <div className="ab-p">
            {ABOUT.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'ab-lead' : 'mu'}>{p}</p>
            ))}
          </div>
        </div>
        <div className="prs">
          {ABOUT.principles.map(([a, b, t], i) => (
            <div className="pr" key={i}>
              <span className="mu">{String(i + 1).padStart(2, '0')}</span>
              <h3>{a} <span className="serif">{b}</span></h3>
              <p className="mu">{t}</p>
            </div>
          ))}
        </div>
        {more && (
          <p className="more-w">
            <a className="more" href="/sobre/">Conheça a Fablee <ArrowRight size={18} aria-hidden="true" /></a>
          </p>
        )}
      </section>
    </div>
  )
}
