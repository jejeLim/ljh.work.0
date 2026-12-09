import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteI } from './SiteI'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteI />
  </StrictMode>,
)
