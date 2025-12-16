import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import ClassCounter from './class_counter'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <ClassCounter />
  </StrictMode>,
)
