import { Nfc } from 'lucide-react'

// Tela da maquininha (genérica)
export default function Pos() {
  return (
    <div className="pos">
      <small>Mesa 01 · 3 pessoas</small>
      <b>R$ 202,40</b>
      <span><Nfc size={34} strokeWidth={1.6} /></span>
      <p>Aproxime, insira ou passe o cartão</p>
    </div>
  )
}
