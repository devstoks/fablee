import Shell from '../Shell'
import PageHero from '../components/PageHero'
import ProjectList from '../components/ProjectList'
import CtaBand from '../components/CtaBand'

export default function Projetos() {
  return (
    <Shell page="projetos">
      <PageHero
        page="projetos"
        title="Projetos"
        accent="e produtos"
        lead="O que já saiu do papel. Hoje, o destaque é o TappUP, o nosso primeiro produto próprio."
      />
      <ProjectList />
      <CtaBand title="O próximo" accent="pode ser o seu." />
    </Shell>
  )
}
