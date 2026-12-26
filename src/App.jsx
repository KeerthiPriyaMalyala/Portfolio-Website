



import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'

import Nav from './components/Nav'
import Hero from './sections/Hero'
import { About, Journey, Skills, Achievements } from './sections/Story'
import Projects from './sections/Projects'
import Coding from './sections/Coding'
import Contact from './sections/Contact'
import Project from './pages/Project'
import NotFound from './pages/NotFound'

const Home = () => (
  <>
    <Hero />
    <About />
    <Journey />
    <Skills />
    <Projects />
    <Coding />
    <Achievements />
    <Contact />
  </>
)

export default function App() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))

    if (el) {
      el.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, key])

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <MotionConfig reducedMotion="user">
        <Nav />

        <main className="bg-[#050505]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<Project />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="wrap border-t border-white/20 bg-[#050505] py-8 text-white/60">
          © {new Date().getFullYear()} Keerthi Priya Malyala
        </footer>
      </MotionConfig>
    </div>
  )
}
