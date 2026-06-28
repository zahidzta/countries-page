import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './router'
import { SettingProvider } from './context/settingContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingProvider>
      <AppRouter />
    </SettingProvider>
  </StrictMode>,
)
