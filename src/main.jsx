import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import AuthProvider  from './Context/AuthProvider.jsx'
import { ThemeProvider } from './Context/ThemeContext.jsx'


createRoot(document.getElementById('root')).render(

    <BrowserRouter>
    <StrictMode>
      <ThemeProvider>
        <AuthProvider>
        <App />
        </AuthProvider>
      </ThemeProvider>
    </StrictMode>
  </BrowserRouter>

)
