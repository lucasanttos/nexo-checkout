import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'

// A aplicação monta uma única jornada de checkout no elemento raiz.
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
