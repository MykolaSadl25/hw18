import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ContactsProvider } from "./context/ContactsContext";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <ContactsProvider>
    <StrictMode>
    <App />
  </StrictMode>,
  </ContactsProvider>
  
)
