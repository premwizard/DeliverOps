import React from 'react'
import ReactDOM from 'react-dom/client'
import AppRoutes from './pages/AppRoutes.jsx'
import './index.css'
import './styles/design-tokens.css'
import ToastProvider from './context/ToastContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ToastProvider>
      <AppRoutes />
    </ToastProvider>
  </React.StrictMode>
)
