



import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const ids = [
  'about',
  'journey',
  'skills',
  'projects',
  'coding',
  'achievements',
  'contact',
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    setActive('')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55%' }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]">
      <nav className="wrap flex h-[90px] items-center justify-between gap-6">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            setOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="shrink-0 -ml-2 font-serif text-[30px] font-bold tracking-tight text-[#F5F0E8]"
        >
          Keerthi<span className="text-[#D71920]">.</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {ids.map((id) => (
            <li key={id}>
              <Link
                to={`/#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className="block whitespace-nowrap rounded-md border border-[#F5F0E8] bg-[#050505] px-4 py-3 text-[14px] font-medium capitalize tracking-wide text-white transition-colors duration-200 hover:bg-white hover:text-black"
              >
                {id}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-md border border-[#F5F0E8] bg-[#050505] text-white lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </motion.span>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-x-0 top-[90px] border-b border-white/10 bg-[#050505] px-5 pb-5 pt-4 shadow-xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-4">
            {ids.map((id) => (
              <Link
                key={id}
                to={`/#${id}`}
                onClick={() => setOpen(false)}
                className="rounded-md border border-[#F5F0E8] bg-[#050505] px-4 py-3 text-center text-sm font-medium capitalize text-white transition-colors duration-200 hover:bg-white hover:text-black"
              >
                {id}
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* Scroll Progress */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-[#D71920]"
      />
    </header>
  )
}
