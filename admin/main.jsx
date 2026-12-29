import { createRoot } from 'react-dom/client'
import '../src/index.css'
import './admin.css'
import { AdminApp } from './App.jsx'

createRoot(document.getElementById('root')).render(<AdminApp />)
