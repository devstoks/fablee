import { LayoutGrid, Store, Grid2x2, ChefHat, History, Banknote, UtensilsCrossed, PanelsTopLeft, QrCode, HeartHandshake, BarChart3, Star, ExternalLink, ArrowLeftRight } from 'lucide-react'
import { STORE } from './data'

const GROUPS = [
  ['No dia a dia', [['Visão do dia', LayoutGrid], ['Balcão', Store], ['Salão', Grid2x2], ['Cozinha', ChefHat], ['Histórico', History], ['Caixa', Banknote]]],
  ['Minha casa', [['Cardápio', UtensilsCrossed], ['Vitrine', PanelsTopLeft], ['Mesas e QR', QrCode], ['Clientes', HeartHandshake]]],
  ['Gestão', [['Relatórios', BarChart3], ['Avaliações', Star]]],
]

export default function Sidebar({ active, badges = {} }) {
  return (
    <aside className="tu-side">
      <div className="tu-store">
        <span className="tu-logo">{STORE.initials}</span>
        <div>
          <b>{STORE.name}</b>
          <small><i /> Ao vivo</small>
        </div>
        <ExternalLink size={16} className="tu-mu" />
      </div>
      <nav>
        {GROUPS.map(([g, items]) => (
          <div key={g}>
            <p>{g}</p>
            {items.map(([t, Icon]) => (
              <span key={t} className={t === active ? 'on' : ''}>
                <em><Icon size={17} strokeWidth={1.9} /></em>
                {t}
                {badges[t] ? <u>{badges[t]}</u> : null}
              </span>
            ))}
          </div>
        ))}
      </nav>
      <div className="tu-user">
        <span>M</span>
        <div>
          <b>{STORE.owner}</b>
          <small>Dona · Trocar</small>
        </div>
        <ArrowLeftRight size={16} className="tu-mu" />
      </div>
    </aside>
  )
}
