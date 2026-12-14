import { useEffect, useState } from 'react'

const KEY = 'fablee-theme'
const read = () => {
  if (typeof document === 'undefined') return 'dark'
  const t = document.documentElement.dataset.theme
  if (t) return t
  try {
    return localStorage.getItem(KEY) || 'dark'
  } catch {
    return 'dark'
  }
}

// Tema preto ou branco, salvo no navegador (public/theme.js aplica antes de a página aparecer)
export function useTheme() {
  const [theme, setTheme] = useState(read)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#ffffff' : '#000000')
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* sem armazenamento */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))]
}
