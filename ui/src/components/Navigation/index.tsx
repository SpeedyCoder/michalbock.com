import { Flex, Heading, IconButton, Link, Menu, Portal } from '@chakra-ui/react'
import { FaBars } from 'react-icons/fa'
import { Link as RouterLink } from 'react-router'
import { ColorModeSwitcher } from './ColorModeSwitcher'

export function Navigation() {
  return (
    <Flex as="nav" h={16} alignItems="center" justifyContent="space-around">
      <Link asChild>
        <RouterLink to="/">
          <Heading as="span" fontSize="20px">
            MICHALBOCK.COM
          </Heading>
        </RouterLink>
      </Link>

      <Menu.Root positioning={{ placement: 'bottom-end' }}>
        <Menu.Trigger asChild>
          <IconButton aria-label="Options" variant="outline">
            <FaBars />
          </IconButton>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              <Menu.Item value="posts" asChild>
                <RouterLink to="/posts">Blog</RouterLink>
              </Menu.Item>
              <Menu.Item value="about" asChild>
                <RouterLink to="/about">About</RouterLink>
              </Menu.Item>
              <Menu.Separator />
              <ColorModeSwitcher />
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </Flex>
  )
}
