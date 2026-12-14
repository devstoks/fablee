// Preferências de privacidade guardadas no navegador do visitante (localStorage).
// Hoje o site NÃO usa cookies nem scripts de rastreamento/analytics.
// Se um dia algum for adicionado, ele só pode ser carregado depois de hasConsent('medicao') === true,
// e o aviso de cookies precisa passar a oferecer as opções "Aceitar" e "Recusar".
const KEY = 'fablee-privacidade'

export function readConsent() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null
  } catch {
    return null
  }
}

export function saveConsent(value) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...value, data: new Date().toISOString() }))
  } catch {
    /* navegador sem armazenamento */
  }
}

export const hasConsent = (cat) => cat === 'necessarios' || !!readConsent()?.[cat]

export const OPEN_EVENT = 'fablee:abrir-privacidade'
export const openPrivacyNotice = () => window.dispatchEvent(new Event(OPEN_EVENT))
