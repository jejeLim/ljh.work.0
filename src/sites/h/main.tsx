import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteH } from './SiteH'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteH />
  </StrictMode>,
)
