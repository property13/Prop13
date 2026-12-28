import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { startSmoothScroll } from './smoothScroll'

const stopSmoothScroll = startSmoothScroll()
if (import.meta.hot) import.meta.hot.dispose(stopSmoothScroll)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
