


import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  ArrowDownRight,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import { profile } from '../data/profile'

const photo = Object.values(
  import.meta.glob('../assets/Profile1.png', {
    eager: true,
    import: 'default',
  })
)[0]

const C = {
  black: '#111111',
  red: '#D71920',
  white: '#F5F0E8',
  softWhite: '#E9E2D7',
}

const stages = [
  {
    name: 'Idea',
    description:
      'Everything begins with a question, a thought, or a little curiosity.',
  },
  {
    name: 'Build',
    description:
      'I experiment, write code, break things, and find better ways.',
  },
  {
    name: 'Create',
    description:
      'The pieces come together into something people can actually use.',
  },
  {
    name: 'Refine',
    description:
      'I keep learning, improving, and making the next version better.',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
}

export default function Hero() {
  const [stage, setStage] = useState(0)

  return (
    <section
      id="home"
      className="relative left-1/2 flex min-h-[100svh] w-screen -translate-x-1/2 flex-col overflow-hidden"
      style={{
        backgroundColor: C.black,
        color: C.white,
      }}
    >
      {/* Background details */}

      <div
        className="pointer-events-none absolute -right-28 top-24 h-80 w-80 rounded-full border md:h-[500px] md:w-[500px]"
        style={{ borderColor: 'rgba(215,25,32,0.22)' }}
      />

      <div
        className="pointer-events-none absolute -right-16 top-40 h-64 w-64 rounded-full border md:h-[400px] md:w-[400px]"
        style={{ borderColor: 'rgba(245,240,232,0.1)' }}
      />

      <div
        className="pointer-events-none absolute -left-24 bottom-24 h-72 w-72 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: C.red }}
      />

     

      {/* Main content */}

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-5 pb-12 pt-24 sm:px-8 md:px-12 lg:px-20 lg:pb-16 lg:pt-28">

        <div className="grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">

          {/* Left introduction */}

          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="relative z-10 lg:col-span-7"
          >
            <motion.div
              variants={reveal}
              className="mb-8 flex items-center gap-3"
            >
              <span
                className="h-px w-10"
                style={{ backgroundColor: C.red }}
              />

              <span
                className="text-xs font-medium uppercase tracking-[0.28em]"
                style={{ color: C.white }}
              >
                Once a little girl, forever exploring new ways
              </span>

              {/* <Sparkles size={15} color={C.red} /> */}
            </motion.div>

            <motion.p
              variants={reveal}
              className="mb-3 text-lg font-medium md:text-xl"
            >
              Hey, I'm 
            </motion.p>

            <motion.h1
              variants={reveal}
              className="max-w-5xl font-serif text-[clamp(3.5rem,8.5vw,8.5rem)] font-medium leading-[0.91] tracking-[-0.065em]"
            >
              Keerthi   Priya
              <br />

              <span
                className="relative inline-block italic"
                style={{ color: C.red }}
              >
                Malyala

                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 1,
                    ease: 'easeOut',
                  }}
                  className="absolute -bottom-1 left-0 h-[4px] w-full origin-left"
                  style={{ backgroundColor: C.red }}
                />
              </span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-lg text-base leading-8 sm:text-lg"
              style={{ color: 'rgba(245,240,232,0.76)' }}
            >
             I'm a 3rd-year Computer Science and Engineering
              student at IARE, Hyderabad, and a full-stack developer
              exploring AI and machine learning. With a strong
              interest in data structures & algorithms and
              writing code.
            </motion.p>

            {/* Buttons */}

            <motion.div
              variants={reveal}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/#projects"
                className="group inline-flex min-h-14 items-center gap-4 px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#F5F0E8]"
                style={{
                  backgroundColor: C.red,
                  color: C.white,
                  clipPath:
                    'polygon(0 0, 94% 0, 100% 22%, 100% 100%, 6% 100%, 0 78%)',
                }}
              >
                Explore my work

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-14 items-center gap-3 border px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
                style={{
                  borderColor: C.white,
                  color: C.white,
                  clipPath:
                    'polygon(0 0, 100% 0, 100% 78%, 94% 100%, 0 100%)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = C.white
                  e.currentTarget.style.color = C.black
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = C.white
                }}
              >
                My resume

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </motion.div>

            {/* Social links */}

            <motion.div
              variants={reveal}
              className="mt-10 flex flex-wrap items-center gap-7 border-t pt-6"
              style={{ borderColor: 'rgba(245,240,232,0.2)' }}
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm transition-all hover:-translate-y-1 hover:text-[#D71920]"
              >
                <Github size={18} />
                GitHub
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm transition-all hover:-translate-y-1 hover:text-[#D71920]"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>

              <Link
                to="/#contact"
                className="flex items-center gap-2 text-sm transition-all hover:-translate-y-1 hover:text-[#D71920]"
              >
                <Mail size={18} />
                Say hello
              </Link>
            </motion.div>
          </motion.div>

          {/* Right photograph */}

          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[430px] lg:col-span-5 lg:ml-auto lg:mr-5 lg:max-w-[470px]"
          >
            <div className="relative mr-3 mt-3">

              {/* Red offset line behind the white photo frame */}

              <div
                className="absolute inset-0 translate-x-4 translate-y-4 border-b-2 border-r-2"
                style={{ borderColor: C.red }}
              />

              {/* White photo frame */}

              <div
                className="relative aspect-[4/5] overflow-hidden border-2"
                style={{
                  borderColor: C.white,
                  backgroundColor: C.softWhite,
                }}
              >
                {photo ? (
                  <motion.img
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{
                      duration: 1.4,
                      ease: 'easeOut',
                    }}
                    src={photo}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="grid h-full place-items-center p-6 text-center"
                    style={{ color: C.black }}
                  >
                    Add src/assets/Profile1.png
                  </div>
                )}

                <div
                  className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-4 text-sm"
                  style={{
                    backgroundColor: 'rgba(17,17,17,0.93)',
                    color: C.white,
                  }}
                >
                  {/* <span>Currently figuring things out.</span> */}
                  {/* <Sparkles size={17} color={C.red} /> */}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive process */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 grid border-t pt-6 md:grid-cols-12 md:gap-8"
          style={{ borderColor: 'rgba(245,240,232,0.25)' }}
        >
          <div className="mb-5 md:col-span-3 md:mb-0">
            <p
              className="text-xs uppercase tracking-[0.25em]"
              style={{ color: 'rgba(245,240,232,0.55)' }}
            >
              A little about my process
            </p>

            <p className="mt-2 font-serif text-2xl italic">
              How things happen.
            </p>
          </div>

          <div className="md:col-span-9">

            <div
              className="grid grid-cols-4 border-b"
              style={{ borderColor: 'rgba(245,240,232,0.25)' }}
            >
              {stages.map((item, i) => (
                <button
                  key={item.name}
                  onClick={() => setStage(i)}
                  aria-pressed={stage === i}
                  className="relative py-3 text-left text-xs transition-all duration-300 sm:text-sm"
                  style={{
                    color:
                      stage === i
                        ? C.white
                        : 'rgba(245,240,232,0.5)',
                    fontWeight: stage === i ? 700 : 400,
                  }}
                >
                  <span className="mr-1 text-xs opacity-60 sm:mr-2">
                    0{i + 1}
                  </span>

                  {item.name}

                  {stage === i && (
                    <motion.span
                      layoutId="stage-indicator"
                      className="absolute bottom-0 left-0 h-[3px] w-full"
                      style={{ backgroundColor: C.red }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4 min-h-[55px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={stage}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  aria-live="polite"
                  className="max-w-xl text-sm leading-7"
                  style={{ color: 'rgba(245,240,232,0.78)' }}
                >
                  {stages[stage].description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}

      <div
        className="relative flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 text-[10px] uppercase tracking-[0.2em] sm:px-8 lg:px-12"
        style={{
          borderColor: 'rgba(245,240,232,0.16)',
          color: 'rgba(245,240,232,0.55)',
        }}
      >
        <span>Made with curiosity & lots of coffee</span>

        <a
          href="#about"
          className="flex items-center gap-2 transition-colors hover:text-white"
        >
          Scroll to explore
          <ArrowDownRight size={16} />
        </a>
      </div>
    </section>
  )
}