import { Bell, SlidersHorizontal, Send, Printer, Wifi, Check } from 'lucide-react'
import Sidebar from './Sidebar'

export default function Balcao() {
  return (
    <div className="tu-app">
      <Sidebar active="Balcão" badges={{ Balcão: 2 }} />
      <main className="tu-main">
        <header className="tu-head">
          <div>
            <div data-h="1">Balcão <span className="tu-live"><Wifi size={14} /> Ao vivo</span></div>
            <p className="tu-mu tu-sub">Os pedidos chegam aqui primeiro. Confira e envie: a cozinha só vê o pedido depois que você enviar.</p>
          </div>
          <div className="tu-actions"><span className="tu-ib"><Bell size={18} /></span><span className="tu-ib"><SlidersHorizontal size={18} /></span></div>
        </header>
        <div className="tu-kanban">
          <section className="k1">
            <div data-h="4"><i /> No balcão <u>2</u></div>
            <Ticket mesa="Mesa 04" sub="Pedido 2346 · Ana" when="agora" items={[['1', 'Combo Café da manhã', 'Creme cheese, expresso'], ['2', 'Cappuccino', 'Sem açúcar']]} send />
            <Ticket mesa="Mesa 12" sub="Pedido 2347 · Rafa" when="1 min" items={[['1', 'Pão na chapa', 'Com manteiga']]} send />
          </section>
          <section className="k2">
            <div data-h="4"><i /> Em preparo <u>2</u></div>
            <Ticket mesa="Mesa 07" sub="Pedido 2341 · Bia" when="4 min" items={[['1', 'Tostex de queijo', ''], ['1', 'Suco de laranja', '300 ml']]} prep />
            <Ticket mesa="Mesa 18" sub="Pedido 2343 · Léo" when="6 min" items={[['2', 'Expresso duplo', '']]} prep />
          </section>
          <section className="k3">
            <div data-h="4"><i /> Saiu da cozinha <u>1</u></div>
            <Ticket mesa="Mesa 01" sub="Pedido 2339 · Nicolas" when="pronto" items={[['1', 'Combo Café da manhã', '']]} done />
          </section>
        </div>
      </main>
    </div>
  )
}

function Ticket({ mesa, sub, when, items, send, prep, done }) {
  return (
    <div className="tu-ticket">
      <div className="tu-ticket-h">
        <div><b>{mesa}</b><small className="tu-mu">{sub}</small></div>
        <span className="tu-chip">{when}</span>
      </div>
      {items.map(([q, n, o]) => (
        <div className="tu-item" key={n}>
          <span>{q}</span>
          <div><b>{n}</b>{o && <small className="tu-mu">{o}</small>}</div>
        </div>
      ))}
      {send && (
        <div className="tu-ticket-a">
          <span className="tu-btn dark full"><Send size={16} /> Enviar para a cozinha</span>
          <div><span className="tu-btn line"><Printer size={16} /> Imprimir</span><span className="tu-red">Cancelar</span></div>
        </div>
      )}
      {prep && <div className="tu-prog"><i style={{ width: '55%' }} /></div>}
      {done && <span className="tu-btn green full"><Check size={16} /> Entregue na mesa</span>}
    </div>
  )
}
