import Shell from '../Shell'
import PageHero from '../components/PageHero'
import Solutions from '../components/Solutions'
import Process from '../components/Process'
import CtaBand from '../components/CtaBand'

export default function Solucoes() {
  return (
    <Shell page="solucoes">
      <PageHero
        page="solucoes"
        title="Soluções"
        accent="sob medida"
        lead="Sistemas, aplicativos e sites. Estratégia, design e desenvolvimento no mesmo time, do primeiro rascunho ao produto no ar."
      >
        <nav className="ph-jump" aria-label="Nesta página">
          <a className="pill" href="#sistemas">Sistemas</a>
          <a className="pill" href="#aplicativos">Aplicativos</a>
          <a className="pill" href="#sites">Sites</a>
        </nav>
      </PageHero>
      <Solutions />
      <Process />
      <CtaBand />
    </Shell>
  )
}
