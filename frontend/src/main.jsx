import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Theme switch: change only the filename below to 'dark.css' or 'pastel.css'.
import './themes/pastel.css'
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
