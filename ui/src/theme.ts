import { createSystem, defaultConfig, defineConfig, defineRecipe } from '@chakra-ui/react'

const linkRecipe = defineRecipe({
  base: {
    _hover: {
      textDecoration: 'underline',
      color: 'blue.500',
    },
  },
})

const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: 'Helvetica, Arial, sans-serif' },
        body: { value: 'Helvetica, Arial, sans-serif' },
      },
    },
    recipes: {
      link: linkRecipe,
    },
  },
})

export const system = createSystem(defaultConfig, config)
