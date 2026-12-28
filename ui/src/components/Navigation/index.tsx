import { FaBars } from 'react-icons/fa'
import { Link as RouterLink } from 'react-router'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Link } from '@/components/ui/link'
import { ThemeSelector } from './ThemeSelector'

export function Navigation() {
  return (
    <nav className="flex h-16 items-center justify-between md:justify-around">
      <Link asChild className="text-xl font-semibold">
        <RouterLink to="/">MICHALBOCK.COM</RouterLink>
      </Link>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button aria-label="Options" variant="outline" size="icon">
            <FaBars />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-36">
          <DropdownMenuItem asChild>
            <RouterLink to="/posts">Blog</RouterLink>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <RouterLink to="/about">About</RouterLink>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <ThemeSelector />
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  )
}
