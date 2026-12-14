import Shell from '../Shell'
import PageHero from '../components/PageHero'
import Contact from '../components/Contact'
import Find from '../components/Find'

export default function Contato() {
  return (
    <Shell page="contato">
      <PageHero
        page="contato"
        title="Fale com a"
        accent="Fablee"
        lead="Conte o que você quer criar pelo WhatsApp, pelo Instagram ou pelo formulário abaixo. Respondemos com os próximos passos."
      />
      <Contact />
      <Find />
    </Shell>
  )
}
