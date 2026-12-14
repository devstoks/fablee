import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import './sections.css'
import './components/tappup/tappup.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
