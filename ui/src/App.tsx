import { Grid, GridItem, Text } from '@chakra-ui/react'
import { Route, Routes } from 'react-router'
import { About } from './components/About'
import { Home } from './components/Home'
import { Navigation } from './components/Navigation'
import { Posts } from './components/Posts'

const currentYear = new Date().getFullYear()

export function App() {
  return (
    <Grid
      minH="100vh"
      p={3}
      textAlign="center"
      templateAreas={`"header" "main" "footer"`}
      gridTemplateRows="60px 1fr 20px"
    >
      <GridItem area="header" as="header">
        <Navigation />
      </GridItem>
      <GridItem area="main" as="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </GridItem>
      <GridItem area="footer" as="footer">
        <Text textStyle="sm" fontWeight="bold">
          &copy; {currentYear} &middot; Michal Bock &middot; All rights reserved.
        </Text>
      </GridItem>
    </Grid>
  )
}
