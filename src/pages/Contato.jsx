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
        lead="Responda 5 perguntas rápidas sobre a sua ideia e a conversa no WhatsApp já começa completa. Respondemos com os próximos passos."
      />
      <Contact />
      <Find />
    </Shell>
  )
}
