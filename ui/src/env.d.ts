type Theme = 'light' | 'dark' | 'system'

interface Window {
  // Defined in src/components/ThemeScript.astro.
  theme: {
    get(): Theme
    set(theme: Theme): void
    system(): 'light' | 'dark'
  }
}
