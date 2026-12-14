import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { PAGES } from './src/site/pages.js'

// Site com várias páginas. Cada página de src/site/pages.js vira um HTML (gerado por scripts/html.mjs).
const fileOf = (p) => (p.path.endsWith('.html') ? p.path.slice(1) : `${p.path.slice(1)}index.html`)

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
    manifest: true,
    rollupOptions: {
      input: Object.fromEntries(PAGES.map((p) => [p.id, resolve(import.meta.dirname, fileOf(p))])),
    },
  },
})
