import { Route, Routes } from 'react-router'
import { About } from './components/About'
import { Home } from './components/Home'
import { Navigation } from './components/Navigation'
import { Posts } from './components/Posts'

const currentYear = new Date().getFullYear()

export function App() {
  return (
    <div className="grid min-h-screen grid-rows-[60px_1fr_20px] px-5 py-3 text-center md:px-3">
      <header>
        <Navigation />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="text-sm font-bold">
        &copy; {currentYear} &middot; Michal Bock &middot; All rights reserved.
      </footer>
    </div>
  )
}
