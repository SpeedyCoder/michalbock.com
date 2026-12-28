import { ChakraProvider } from '@chakra-ui/react'
import { ThemeProvider } from 'next-themes'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import { system } from './theme'

const container = document.getElementById('root')
if (!container) throw new Error('Failed to find the root element')

createRoot(container).render(
  <StrictMode>
    <ChakraProvider value={system}>
      {/* The inline script next-themes injects only matters for SSR; marking it as data stops React warning about it. */}
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        disableTransitionOnChange
        scriptProps={{ type: 'application/json' }}
      >
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </ChakraProvider>
  </StrictMode>,
)
