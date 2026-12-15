import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/variables.css'
import '../../styles/global.css'
import Privacidad from './privacidad'

createRoot(document.getElementById('root')).render(<StrictMode><Privacidad /></StrictMode>)