import { StrictMode } from 'react'
import './index.css'
import App from './App.jsx'
import ReactDom from 'react-dom/client'

const root = document.getElementById('root')

ReactDom.createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
