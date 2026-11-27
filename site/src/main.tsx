import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { revealPage, stylesLoaded } from './lib/page-load.ts'

function Page() {
  useEffect(() => {
    void revealPage()
  }, [])
  return <App />
}

window.pageLoader?.progress(60)

// The page measures itself as it mounts, so the styles need to be there first.
stylesLoaded().then(() => {
  window.pageLoader?.progress(80)
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
})
