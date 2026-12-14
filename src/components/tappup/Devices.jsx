import Screen from './Screen'
import Dashboard from './Dashboard'
import Salao from './Salao'
import Balcao from './Balcao'
import Cozinha from './Cozinha'
import ClientApp from './ClientApp'
import Pos from './Pos'

const SCREENS = {
  dashboard: [1280, 800, Dashboard, 'Painel do TappUP: visão do dia'],
  salao: [1280, 800, Salao, 'Painel do TappUP: mapa do salão'],
  balcao: [1280, 800, Balcao, 'Painel do TappUP: balcão'],
  cozinha: [1180, 820, Cozinha, 'Tela da cozinha do TappUP'],
}

export function SystemScreen({ name, toast, ...p }) {
  const [w, h, C, label] = SCREENS[name]
  return (
    <Screen w={w} h={h} label={label}>
      <C toast={toast} {...p} />
    </Screen>
  )
}

export function Browser({ name, toast, className = '' }) {
  return (
    <div className={`dv-browser ${className}`}>
      <div className="dv-bar"><i /><i /><i /><span>TappUP · Painel</span></div>
      <SystemScreen name={name} toast={toast} />
    </div>
  )
}

export function Laptop({ name, toast, className = '' }) {
  return (
    <div className={`dv-laptop ${className}`}>
      <div className="dv-lid"><SystemScreen name={name} toast={toast} /></div>
      <div className="dv-base" />
    </div>
  )
}

export function Tablet({ name, toast, className = '' }) {
  return (
    <div className={`dv-tablet ${className}`}>
      <SystemScreen name={name} toast={toast} />
    </div>
  )
}

export function PhoneDevice({ view = 'menu', className = '' }) {
  return (
    <div className={`dv-phone ${className}`}>
      <Screen w={390} h={844} label="App do cliente do TappUP no celular">
        <ClientApp view={view} />
      </Screen>
    </div>
  )
}

export function PosDevice({ className = '' }) {
  return (
    <div className={`dv-pos ${className}`}>
      <div className="dv-pos-scr">
        <Screen w={240} h={300} label="Maquininha cobrando a mesa">
          <Pos />
        </Screen>
      </div>
      <div className="dv-pos-keys">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
    </div>
  )
}
