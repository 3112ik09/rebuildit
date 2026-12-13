import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { useStore } from './store'

// development only: lets the automated mobile-layout test inspect app state
if (import.meta.env.DEV) {
  ;(window as any).__store = useStore
  void import('./data/objects').then((m) => ((window as any).__objects = m.OBJECTS))
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
