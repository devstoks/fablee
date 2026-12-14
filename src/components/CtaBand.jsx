import { CONTACT } from '../lib/content'
import Magnetic from './Magnetic'
import NewTab from './NewTab'

// Chamada para contato no fim das páginas internas
export default function CtaBand({ href = '/comecar/', extra = null, title = 'Tem uma ideia?', accent = 'Vamos conversar.', text = 'Uma conversa rápida para entender o que você precisa e por onde começar.' }) {
  return (
    <section className="cta-b inv tone-rose">
      <div className="wrap cta-b-in">
        <h2>{title} <span className="serif">{accent}</span></h2>
        <p className="mu">{text}</p>
        <div className="ctas">
          <Magnetic href={href} className="btn">Começar um projeto</Magnetic>
          <Magnetic href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn o">
            Chamar no WhatsApp<NewTab />
          </Magnetic>
        </div>
        {extra}
      </div>
    </section>
  )
}
