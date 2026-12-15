import Shell from '../Shell'
import PageHero from '../components/PageHero'

export default function NotFound() {
  return (
    <Shell page="404">
      <PageHero
        page="404"
        title="Página"
        accent="não encontrada."
        lead="Este endereço não existe ou mudou de lugar. Escolha um caminho para continuar:"
      >
        <div className="ctas ph-ctas">
          <a className="btn" href="/">Ir para o início</a>
          <a className="btn o" href="/projetos/tappup/">Conhecer o TappUP</a>
          <a className="btn o" href="/comecar/">Fale com a gente</a>
        </div>
      </PageHero>
    </Shell>
  )
}
