import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/funnel-display/300.css'
import '@fontsource/funnel-display/800.css'
import '@fontsource/funnel-sans/400.css'
import '@fontsource/funnel-sans/600.css'
import './tokens.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
