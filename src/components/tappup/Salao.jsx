import { Gift, Banknote, ChevronRight } from 'lucide-react'
import Sidebar from './Sidebar'
import { Toast } from './Dashboard'

const T = {
  1: ['pay', 202.4], 3: ['open', null], 4: ['bill', 178.2], 5: ['bill', 19.8], 6: ['open', 79.2], 7: ['pay', 59.4],
  8: ['pay', 39.6], 12: ['open', 110], 14: ['open', 46], 15: ['call', 88.5], 18: ['open', 32],
}
const LABEL = { pay: 'Em pagamento', open: 'Aberta', bill: 'Pediu a conta', call: 'Chamando', free: 'Livre' }
const money = (v) => 'R$ ' + v.toFixed(2).replace('.', ',')

export default function Salao({ toast, compact }) {
  const n = compact ? 12 : 16
  return (
    <div className="tu-app">
      <Sidebar active="Salão" />
      <main className="tu-main tu-salao">
        <div className="tu-salao-l">
          <header className="tu-head">
            <div data-h="1">Salão</div>
            <div className="tu-legend">
              <span><i className="free" /> Livre 12</span>
              <span><i className="open" /> Aberta 10</span>
              <span><i className="bill" /> Pediu a conta 5</span>
              <span><i className="pay" /> Em pagamento 3</span>
            </div>
          </header>
          <div className="tu-tabs"><span className="on">Todas</span><span>Ocupadas 18</span><span>Chamando 1</span></div>
          <div className="tu-tables">
            {Array.from({ length: n }, (_, i) => {
              const id = i + 1
              const [st, v] = T[id] || ['free', null]
              return (
                <div key={id} className={`tu-t ${st} ${id === 1 ? 'sel' : ''}`}>
                  <b>{String(id).padStart(2, '0')}</b>
                  {st !== 'free' && <i />}
                  <small>{LABEL[st]}</small>
                  {st !== 'free' && <strong>{v ? money(v) : 'Sem pedidos'}</strong>}
                </div>
              )
            })}
          </div>
        </div>
        <aside className="tu-panel">
          <div className="tu-panel-h">
            <div><div data-h="2">Mesa 01</div><small className="tu-mu">3 pessoas · há 48 min</small></div>
            <span className="tu-pill pay"><i /> Em pagamento</span>
          </div>
          {[
            ['N', 'Nicolas', 22, '1× Combo Café da manhã', 'Sem fidelidade', 'b'],
            ['A', 'Ana', 158.4, '2× Cappuccino, 1× Pão na chapa e mais 5', '3 de 10 carimbos', 'g'],
            ['M', 'Marcos', 22, '1× Combo Café da manhã', '7 de 10 carimbos', 'k'],
          ].map(([i, n, v, d, f, c]) => (
            <div className="tu-person" key={n}>
              <div className="tu-person-h"><span className={`tu-av ${c}`}>{i}</span><b>{n}</b><b>{money(v)}</b></div>
              <small className="tu-mu">{d}</small>
              <small className="tu-fid"><Gift size={14} /> {f}</small>
            </div>
          ))}
          <div className="tu-total">
            <div className="tu-mu"><small>Subtotal · serviço 10%</small><small>R$ 184,00 · R$ 18,40</small></div>
            <div><span>Total da mesa</span><b>R$ 202,40</b></div>
            <span className="tu-btn green"><Banknote size={18} /> Registrar pagamento</span>
            <span className="tu-btn soft">Ver detalhes <ChevronRight size={16} /></span>
          </div>
        </aside>
      </main>
      {toast && <Toast text="Mesa 15 chamou o garçom" sub="agora" />}
    </div>
  )
}
