import { ThemeProvider } from 'next-themes'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './index.css'

const container = document.getElementById('root')
if (!container) throw new Error('Failed to find the root element')

createRoot(container).render(
  <StrictMode>
    {/* index.html applies the theme before first paint, so the script next-themes injects is marked as data to stop React warning about it. */}
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      scriptProps={{ type: 'application/json' }}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
