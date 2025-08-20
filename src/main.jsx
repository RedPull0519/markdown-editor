import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'tippy.js/dist/tippy.css' // For slash command popup
// Import highlight.js theme for syntax highlighting
import 'highlight.js/styles/github-dark.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
