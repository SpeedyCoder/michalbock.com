import { Menu } from '@chakra-ui/react'
import { useTheme } from 'next-themes'
import { FaMoon, FaSun } from 'react-icons/fa'

export function ColorModeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <Menu.Item value="color-mode" onSelect={() => setTheme(isDark ? 'light' : 'dark')}>
      {isDark ? <FaSun /> : <FaMoon />}
      {isDark ? 'Light' : 'Dark'} Mode
    </Menu.Item>
  )
}
