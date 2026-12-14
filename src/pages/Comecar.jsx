import { useTheme } from '../lib/theme'
import Wizard from '../components/Wizard'
import CookieNotice from '../components/CookieNotice'

// Tela própria do formulário em passos (sem cabeçalho e rodapé do site, para focar nas perguntas)
export default function Comecar() {
  useTheme()
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Wizard />
      <CookieNotice delay={1200} />
    </>
  )
}
