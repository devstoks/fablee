import { ArrowRight } from 'lucide-react'
import { PROJECTS } from '../lib/content'
import { Browser, PhoneDevice } from './tappup/Devices'
import TappupInstagram from './TappupInstagram'

// Página Projetos: um cartão por projeto, com link para a página dele
export default function ProjectList() {
  return (
    <section className="pl wrap" aria-labelledby="pl-h">
      <h2 id="pl-h" className="sr-only">Lista de projetos</h2>
      {PROJECTS.map((p) => (
        <article className="pl-card" key={p.id}>
          <a className="pl-vis" href={`/projetos/${p.id}/`} tabIndex={-1} aria-hidden="true">
            <Browser name="dashboard" className="pl-sys" />
            <PhoneDevice view="menu" className="pl-mob" />
          </a>
          <div className="pl-txt">
            <span className="badge"><i className="live" aria-hidden="true" />{p.status}</span>
            <h3><a href={`/projetos/${p.id}/`}>{p.name}</a></h3>
            <p className="pl-lead">{p.text}</p>
            <ul className="mu">
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            <dl className="pl-meta">
              {p.meta.map(([k, v]) => (
                <div key={k}><dt className="mu">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <a className="more" href={`/projetos/${p.id}/`}>Ver o projeto <ArrowRight size={18} aria-hidden="true" /></a>
            {p.id === 'tappup' && <TappupInstagram />}
          </div>
        </article>
      ))}
      <p className="pl-next mu">Novos projetos em breve. Os próximos capítulos estão sendo escritos.</p>
    </section>
  )
}
