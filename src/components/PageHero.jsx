import { byId } from '../site/pages'
import HomeBack from './HomeBack'

// Abertura das páginas internas: trilha (breadcrumb), título principal (h1) e texto de apoio.
// A entrada é feita em CSS para aparecer já na primeira pintura, sem piscar.
export default function PageHero({ page, title, accent, lead, children }) {
  const p = byId[page]
  const parent = p.parent && byId[p.parent]
  return (
    <section className="ph wrap">
      <div className="ph-top">
        <HomeBack />
        <nav className="crumbs mu" aria-label="Você está em">
          <ol>
            <li><a href="/">Início</a></li>
            {parent && <li><a href={parent.path}>{parent.name}</a></li>}
            <li aria-current="page">{p.name}</li>
          </ol>
        </nav>
      </div>
      <h1 className="ph-h">
        {title}
        {accent && <> <span className="serif">{accent}</span></>}
      </h1>
      {lead && <p className="ph-lead mu">{lead}</p>}
      {children}
    </section>
  )
}
