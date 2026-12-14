// Aplica o tema salvo antes da página aparecer (evita piscar de preto para branco).
try {
  var t = localStorage.getItem('fablee-theme')
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t
} catch {
  /* sem armazenamento */
}
// A abertura animada já foi vista nesta sessão: a página abre direto (veja src/lib/intro.js)
try {
  if (sessionStorage.getItem('fablee-abertura') === '1') document.documentElement.classList.add('intro-seen')
} catch {
  /* sem armazenamento */
}
