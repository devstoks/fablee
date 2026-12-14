import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { TEAM } from '../lib/content'
import Kicker from './Kicker'
import Symbol from './Symbol'
import NewTab from './NewTab'

const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => w.length > 2 || w === name)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

// Quem está por trás da Fablee: foto, cargo, descrição e links de cada pessoa
export default function Team() {
  const root = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.from('.tm-card', { y: 70, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.tm-list', start: 'top 85%' } })
      gsap.utils.toArray('.tm-ph').forEach((ph) =>
        gsap.fromTo(ph, { clipPath: 'inset(100% 0 0 0 round 24px)' }, { clipPath: 'inset(0% 0 0 0 round 24px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: ph, start: 'top 88%' } })
      )
    },
    { scope: root }
  )
  return (
    <section id="equipe" className="tm inv tone-rose" ref={root} aria-labelledby="tm-h">
      <div className="wrap">
        <Kicker>Equipe</Kicker>
        <div className="tm-top">
          <h2 id="tm-h" className="tm-h">Quem está <span className="serif">por trás</span></h2>
          <p className="mu">Duas pessoas, um estúdio. Quem desenha, desenvolve e responde quando você chama.</p>
        </div>
        <div className="tm-list">
          {TEAM.map((p) => {
            const links = p.links.filter((l) => l.href)
            return (
              <article className="tm-card" key={p.id}>
                <div className="tm-ph">
                  {p.photo ? (
                    <img src={p.photo} alt={`Foto de ${p.name}`} loading="lazy" width="800" height="1000" />
                  ) : (
                    <div className="tm-mono" aria-hidden="true">
                      <Symbol className="tm-sym" />
                      <span>{initials(p.name)}</span>
                    </div>
                  )}
                </div>
                <div className="tm-txt">
                  <h3>{p.name}</h3>
                  {p.role && <p className="tm-role">{p.role}</p>}
                  {p.bio && <p className="mu tm-bio">{p.bio}</p>}
                  {links.length > 0 && (
                    <ul className="tm-links">
                      {links.map((l) => (
                        <li key={l.label}>
                          <a href={l.href} target="_blank" rel="noopener noreferrer">
                            {l.label} <ArrowUpRight size={16} aria-hidden="true" />
                            <NewTab />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
