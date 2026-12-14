import Shell from '../Shell'
import PageHero from '../components/PageHero'
import About from '../components/About'
import Team from '../components/Team'
import Capabilities from '../components/Capabilities'
import Process from '../components/Process'
import CtaBand from '../components/CtaBand'

export default function Sobre() {
  return (
    <Shell page="sobre">
      <PageHero
        page="sobre"
        title="Sobre a"
        accent="Fablee"
        lead="Um estúdio de produto digital. Desenhamos e desenvolvemos sistemas, aplicativos e sites sob medida, e também criamos os nossos próprios produtos."
      />
      <About />
      <Team />
      <Process />
      <Capabilities more />
      <CtaBand />
    </Shell>
  )
}
