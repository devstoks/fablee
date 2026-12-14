// A abertura animada aparece na primeira visita da sessão; depois, a página abre direto.
// public/theme.js marca <html class="intro-seen"> antes da pintura para o HTML pronto não mostrar a abertura de novo.
const KEY = 'fablee-abertura'
export const introSeen = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}
export const markIntroSeen = () => {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* sem armazenamento */
  }
}
