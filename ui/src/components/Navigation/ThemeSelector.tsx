import { useTheme } from 'next-themes'
import { FaDesktop, FaMoon, FaSun } from 'react-icons/fa'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

const modes = {
  light: { label: 'Light Mode', icon: FaSun },
  dark: { label: 'Dark Mode', icon: FaMoon },
  system: { label: 'System Mode', icon: FaDesktop },
}

export function ThemeSelector() {
  const { theme, systemTheme, setTheme } = useTheme()

  // Cycle system -> opposite of system -> same as system, so the first click always has a visible effect.
  const system = systemTheme ?? 'light'
  const opposite = system === 'dark' ? 'light' : 'dark'
  const next = theme === opposite ? system : theme === system ? 'system' : opposite
  const { label, icon: Icon } = modes[next]

  return (
    <DropdownMenuItem
      onSelect={(event) => {
        // Keep the menu open so the modes can be clicked through.
        event.preventDefault()
        setTheme(next)
      }}
    >
      <Icon />
      {label}
    </DropdownMenuItem>
  )
}
