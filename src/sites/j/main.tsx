import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteJ } from './SiteJ'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteJ />
  </StrictMode>,
)
