import { ChefHat, Clock, Check, Flame } from 'lucide-react'
import { Toast } from './Dashboard'

const COLS = [
  ['Novos', 'n', [['Mesa 04', '0:42', [['1', 'Combo Café da manhã', 'Creme cheese'], ['2', 'Cappuccino', 'Sem açúcar']]], ['Mesa 12', '1:10', [['1', 'Pão na chapa', '']]]]],
  ['Preparando', 'p', [['Mesa 07', '4:05', [['1', 'Tostex de queijo', ''], ['1', 'Suco de laranja', '300 ml']]], ['Mesa 18', '6:20', [['2', 'Expresso duplo', '']]]]],
  ['Pronto', 'r', [['Mesa 01', '9:12', [['1', 'Combo Café da manhã', '']]]]],
]

export default function Cozinha({ toast }) {
  return (
    <div className="tu-kds">
      <header>
        <div data-h="1"><ChefHat size={26} /> Cozinha</div>
        <div><span className="tu-live dark"><i /> Ao vivo</span><span className="tu-mu">15:06</span></div>
      </header>
      <div className="tu-kds-cols">
        {COLS.map(([t, k, list]) => (
          <section key={t} className={k}>
            <div data-h="4">{t} <u>{list.length}</u></div>
            {list.map(([m, time, items]) => (
              <div className="tu-kt" key={m}>
                <div className="tu-kt-h"><b>{m}</b><span><Clock size={14} /> {time}</span></div>
                {items.map(([q, n, o]) => (
                  <p key={n}><span>{q}×</span> {n}{o && <small>{o}</small>}</p>
                ))}
                <span className="tu-kbtn">
                  {k === 'n' && <><Flame size={16} /> Começar a preparar</>}
                  {k === 'p' && <><Check size={16} /> Marcar pronto</>}
                  {k === 'r' && <>Aguardando garçom</>}
                </span>
              </div>
            ))}
          </section>
        ))}
      </div>
      {toast && <Toast />}
    </div>
  )
}
