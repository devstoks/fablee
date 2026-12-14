import { COMPANY, show } from '../lib/company'
import { openPrivacyNotice } from '../lib/consent'

// Identificação da empresa (Decreto 7.962/2013) e links legais, no rodapé.
export default function CompanyInfo() {
  return (
    <div className="co">
      <nav className="co-links" aria-label="Políticas e termos">
        <a href="/privacidade/">Política de privacidade</a>
        <a href="/termos/">Termos de uso</a>
        <a href="/cookies/">Política de cookies</a>
        <a href="/reembolso/">Reembolso e cancelamento</a>
        <button type="button" onClick={openPrivacyNotice}>Aviso de cookies</button>
      </nav>
      <p className="co-id">
        {COMPANY.marca} · {show(COMPANY.razaoSocial)} · CNPJ {show(COMPANY.cnpj)} · {show(COMPANY.endereco)} · {show(COMPANY.email)}
      </p>
    </div>
  )
}
