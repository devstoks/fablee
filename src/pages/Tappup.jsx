import Shell from '../Shell'
import PageHero from '../components/PageHero'
import Showcase from '../components/Showcase'
import Aparelhos from '../components/Aparelhos'
import Projects from '../components/Projects'
import { TappupFlow, TappupRoles } from '../components/TappupInfo'
import CtaBand from '../components/CtaBand'
import TappupInstagram from '../components/TappupInstagram'

export default function Tappup() {
  return (
    <Shell page="tappup">
      <PageHero
        page="tappup"
        title="TappUP"
        lead="O nosso primeiro produto próprio. Um sistema para restaurantes, bares e cafeterias que liga a mesa, a cozinha, o balcão e o caixa."
      />
      <Showcase title="O sistema" />
      <TappupFlow />
      <Aparelhos />
      <TappupRoles />
      <Projects />
      <CtaBand href="/comecar/?tipo=tappup" extra={<TappupInstagram />} title="Quer o TappUP" accent="na sua casa?" text="Fale com a gente para conhecer o sistema e ver como ele se encaixa no seu dia a dia." />
    </Shell>
  )
}
