import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './index.css'
import App from './App'

async function enableMocking() {
  console.log('Mock check:', {
    dev: import.meta.env.DEV,
    mocks: import.meta.env.VITE_USE_MOCKS,
  })

  if (!import.meta.env.DEV || import.meta.env.VITE_USE_MOCKS !== 'true') {
    console.log('Skipping MSW')
    return
  }

  console.log('Starting MSW')
  const { worker } = await import('./mocks/browser')
  await worker.start()
  console.log('MSW started')
}


enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})