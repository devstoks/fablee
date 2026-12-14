import { DollarSign, Receipt, Grid2x2, Flame, ChevronRight, BarChart3, HandPlatter, Bell, CreditCard } from 'lucide-react'
import Sidebar from './Sidebar'

const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
const SALES = [12, 34, 58, 41, 72, 96, 64, 38, 30, 44, 62, 80, 52]

const NEED = [
  ['conta', 'Mesa 30 pediu a conta', 'há 2 min', Receipt],
  ['garcom', 'Mesa 12 chamou o garçom', 'agora', HandPlatter],
  ['parte', 'Mesa 04 · Ana quer pagar a parte dela', 'há 1 min', CreditCard],
  ['pronto', 'Pedido pronto para levar · Mesa 07', 'há 30 s', Bell],
]

export default function Dashboard({ toast }) {
  const max = Math.max(...SALES)
  return (
    <div className="tu-app">
      <Sidebar active="Visão do dia" badges={{ Cozinha: 4 }} />
      <main className="tu-main">
        <header className="tu-head">
          <div>
            <small className="tu-mu">Segunda, 14 de dezembro · 15:06</small>
            <div data-h="1">Boa tarde, Marina</div>
          </div>
          <div className="tu-actions">
            <span className="tu-btn ghost"><Grid2x2 size={17} /> Abrir Salão</span>
            <span className="tu-btn dark"><BarChart3 size={17} /> Relatórios</span>
          </div>
        </header>
        <section className="tu-kpis">
          <div className="tu-card">
            <p><em className="g"><DollarSign size={16} /></em> Faturamento hoje</p>
            <b>R$ 3.482,90</b>
            <small className="tu-up">+12% em relação a ontem</small>
          </div>
          <div className="tu-card">
            <p><em className="b"><Receipt size={16} /></em> Ticket médio</p>
            <b>R$ 68,40</b>
            <small className="tu-mu">51 comandas pagas</small>
          </div>
          <div className="tu-card">
            <p><em className="g"><Grid2x2 size={16} /></em> Mesas ocupadas</p>
            <b>18 <span>de 30</span></b>
            <div className="tu-bar"><i style={{ width: '60%' }} /></div>
          </div>
          <div className="tu-card">
            <p><em className="o"><Flame size={16} /></em> Na cozinha</p>
            <b>4 <span>pedidos</span></b>
            <small className="tu-mu">Mais antigo há 6 min</small>
          </div>
        </section>
        <section className="tu-row">
          <div className="tu-card tu-chart">
            <div className="tu-card-h">
              <div data-h="3">Vendas por hora</div>
              <span className="tu-chip">Hoje</span>
            </div>
            <div className="tu-bars">
              {SALES.map((v, i) => (
                <div key={i}>
                  <i style={{ height: `${(v / max) * 100}%` }} className={i === 5 ? 'hi' : ''} />
                  <small>{HOURS[i]}h</small>
                </div>
              ))}
            </div>
          </div>
          <div className="tu-card tu-need">
            <div className="tu-card-h">
              <div data-h="3">Precisa de você</div>
              <span className="tu-count">4</span>
            </div>
            {NEED.map(([k, t, s, Icon]) => (
              <div className={`tu-need-i ${k}`} key={t}>
                <em><Icon size={17} /></em>
                <div>
                  <b>{t}</b>
                  <small>{s}</small>
                </div>
                <ChevronRight size={18} className="tu-mu" />
              </div>
            ))}
          </div>
        </section>
      </main>
      {toast && <Toast />}
    </div>
  )
}

export function Toast({ text = 'Novo pedido · Mesa 04', sub = 'Ana · 2 itens' }) {
  return (
    <div className="tu-toast">
      <em><Bell size={16} /></em>
      <div>
        <b>{text}</b>
        <small>{sub}</small>
      </div>
    </div>
  )
}
