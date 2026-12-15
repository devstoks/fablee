import Magnetic from './Magnetic'

// Chamada para contato no fim das páginas internas
export default function CtaBand({ href = '/comecar/', extra = null, title = 'Tem uma ideia?', accent = 'Vamos conversar.', text = 'Uma conversa rápida para entender o que você precisa e por onde começar.' }) {
  return (
    <section className="cta-b inv tone-rose">
      <div className="wrap cta-b-in">
        <h2>{title} <span className="serif">{accent}</span></h2>
        <p className="mu">{text}</p>
        <p className="mu cta-b-note">Antes, 5 perguntas rápidas para a conversa já começar completa.</p>
        <div className="ctas">
          <Magnetic href={href} className="btn">Chamar no WhatsApp</Magnetic>
        </div>
        {extra}
      </div>
    </section>
  )
}
