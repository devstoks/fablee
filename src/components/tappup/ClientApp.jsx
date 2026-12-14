import { Bell, ShoppingBag, Coffee, Croissant, Sandwich, CupSoda, CakeSlice, Plus, HandPlatter, Wifi, Star, Check, ChevronRight, Clock, User } from 'lucide-react'
import { STORE } from './data'

function StatusBar() {
  return (
    <div className="ca-sb">
      <b>9:41</b>
      <span className="ca-island" />
      <span className="ca-sbi"><i /><i /><i /><em /></span>
    </div>
  )
}

function Top({ title = 'Boa tarde, Ana', bag = 2 }) {
  return (
    <div className="ca-top">
      <span className="ca-logo">{STORE.initials}</span>
      <div><b>{title}</b><small>Mesa 04</small></div>
      <span className="ca-ic"><Bell size={18} /><i /></span>
      <span className="ca-ic acc"><ShoppingBag size={18} />{bag ? <u>{bag}</u> : null}</span>
    </div>
  )
}

const CATS = [['Cafés', Coffee], ['Padaria', Croissant], ['Lanches', Sandwich], ['Bebidas', CupSoda], ['Doces', CakeSlice]]

function Menu() {
  return (
    <>
      <Top />
      <div className="ca-banner">
        <img src="/tappup/foto-combo.webp" alt="" />
        <div><small>Até 11h</small><b>Café da manhã<br />completo</b></div>
        <span className="ca-dots"><i className="on" /><i /><i /></span>
      </div>
      <div className="ca-cats">
        {CATS.map(([t, I], i) => (
          <span key={t} className={i === 0 ? 'on' : ''}><em><I size={20} /></em>{t}</span>
        ))}
      </div>
      <div data-h="5" className="ca-h">Mais vendidos</div>
      <div className="ca-best">
        {[['1º', 'Combo Café da manhã', 'R$ 18,00', 'foto-combo'], ['2º', 'Cappuccino', 'R$ 12,00', 'foto-cafe'], ['3º', 'Pão na chapa', 'R$ 8,00', 'foto-pao']].map(([r, n, p, f]) => (
          <div key={n}>
            <span><img src={`/tappup/${f}.webp`} alt="" /><u>{r}</u></span>
            <b>{n}</b>
            <small>{p}</small>
          </div>
        ))}
      </div>
      <div data-h="5" className="ca-h">Cafés</div>
      <div className="ca-list">
        {[['Cappuccino', 'Expresso, leite vaporizado e canela', 'R$ 12,00', 'foto-cafe'], ['Expresso duplo', 'Grãos especiais da casa', 'R$ 9,00', 'foto-cafe']].map(([n, d, p, f]) => (
          <div key={n}>
            <div><b>{n}</b><small>{d}</small><strong>{p}</strong></div>
            <span><img src={`/tappup/${f}.webp`} alt="" /><i><Plus size={16} /></i></span>
          </div>
        ))}
      </div>
      <div className="ca-cta"><span>Ver comanda · 2 itens</span><b>R$ 30,00</b></div>
    </>
  )
}

function Inicio() {
  return (
    <>
      <div className="ca-hero">
        <img src="/tappup/foto-combo.webp" alt="" />
        <span className="ca-dots"><i className="on" /><i /><i /></span>
      </div>
      <div className="ca-home">
        <span className="ca-logo big">{STORE.initials}</span>
        <small>{STORE.name}</small>
        <div data-h="3">Boa tarde, Ana</div>
        <span className="ca-mesa">Mesa 04</span>
        <span className="ca-btn">Ver cardápio <ChevronRight size={18} /></span>
        <div className="ca-short">
          <span><HandPlatter size={20} />Chamar garçom</span>
          <span><Wifi size={20} />Wi-Fi</span>
          <span><Star size={20} />Avaliar</span>
        </div>
      </div>
    </>
  )
}

const STEPS = ['Pedido enviado', 'A cozinha recebeu', 'Saiu da cozinha', 'Entregue']

function Comanda() {
  return (
    <>
      <Top title="Sua comanda" bag={0} />
      <div className="ca-seg"><span className="on">Minha parte</span><span>Mesa toda</span></div>
      <div className="ca-track">
        <div className="ca-track-h"><b>Pedido 2346</b><small><Clock size={13} /> 5 a 10 min</small></div>
        {STEPS.map((s, i) => (
          <p key={s} className={i < 2 ? 'done' : i === 2 ? 'now' : ''}>
            <i>{i < 2 ? <Check size={12} strokeWidth={3} /> : null}</i>{s}
          </p>
        ))}
      </div>
      <div className="ca-items">
        {[['1', 'Combo Café da manhã', 'Creme cheese, expresso', 'R$ 18,00'], ['1', 'Cappuccino', 'Sem açúcar', 'R$ 12,00']].map(([q, n, o, p]) => (
          <div key={n}><span>{q}</span><div><b>{n}</b><small>{o}</small></div><b>{p}</b></div>
        ))}
        <div className="ca-sum"><span>Minha parte</span><b>R$ 30,00</b></div>
        <div className="ca-sum mu"><span><User size={13} /> Mesa toda · 3 pessoas</span><span>R$ 202,40</span></div>
      </div>
      <div className="ca-cta light"><span>Pedir a conta</span></div>
    </>
  )
}

export default function ClientApp({ view = 'menu' }) {
  return (
    <div className="ca">
      <StatusBar />
      {view === 'menu' && <Menu />}
      {view === 'inicio' && <Inicio />}
      {view === 'comanda' && <Comanda />}
      <span className="ca-home-ind" />
    </div>
  )
}
