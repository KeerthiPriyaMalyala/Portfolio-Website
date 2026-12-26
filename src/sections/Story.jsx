

















import { useState } from 'react'
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  Trophy,
  Sparkles,
  Terminal,
  Rocket,
  Star,
} from 'lucide-react'

import {
  about,
  journey,
  skills,
  achievements,
} from '../data/profile'

// Technology logos from Simple Icons CDN
const techLogos = {
  python: 'python',
  java: 'java',
  c: 'c',
  javascript: 'javascript',
  typescript: 'typescript',

  react: 'react',
  html: 'html5',
  html5: 'html5',
  css: 'css3',
  css3: 'css3',
  tailwind: 'tailwindcss',
  tailwindcss: 'tailwindcss',

  node: 'nodedotjs',
  nodejs: 'nodedotjs',
  express: 'express',
  expressjs: 'express',

  rest: 'postman',
  restapi: 'postman',
  restapis: 'postman',
  jwt: 'jsonwebtokens',
  jwtauthentication: 'jsonwebtokens',

  mongodb: 'mongodb',
  mysql: 'mysql',
  sql: 'mysql',
  flask: 'flask',
  fastapi: 'fastapi',

  numpy: 'numpy',
  pandas: 'pandas',
  matplotlib: 'matplotlib',
  seaborn: null,
  scikitlearn: 'scikitlearn',
  sklearn: 'scikitlearn',
  tensorflow: 'tensorflow',
  pytorch: 'pytorch',
  opencv: 'opencv',

  git: 'git',
  github: 'github',
  docker: 'docker',
  postman: 'postman',
  vercel: 'vercel',
  render: 'render',

  openai: 'openai',
  generativeai: 'openai',
}

function getLogo(name) {
  const key = String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')

  return techLogos[key]
}

function getSkillEmoji(name) {
  const key = String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')

  const emojis = {
    machinelearning: '🧠',
    supervisedlearning: '🎯',
    unsupervisedlearning: '🔍',
    deeplearning: '🧬',
    nlp: '💬',
    naturallanguageprocessing: '💬',
    generativeai: '✨',
    agenticai: '🤖',
    cnn: '👁️',
    rnn: '🔄',
    tfidf: '📝',
    transformers: '⚡',
    attention: '🎯',
    seaborn: '📊',
    rest: '🔗',
    restapi: '🔗',
    restapis: '🔗',
    jwtauthentication: '🔐',
    jwt: '🔐',
  }

  return emojis[key] || '💻'
}

function Heading({ eyebrow, title, number }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-4">
      <div>
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D71920]">
          <span className="h-px w-7 bg-[#D71920]" />
          {eyebrow}
        </p>

        <h2 className="font-serif text-4xl font-bold tracking-tight text-white md:text-6xl">
          {title}
          <span className="text-[#D71920]">.</span>
        </h2>
      </div>

      <span className="font-mono text-sm text-white/35">
        {number}
      </span>
    </div>
  )
}

export function About() {
  const aboutItems = Array.isArray(about) ? about : []

  return (
    <section id="about" className="sec scroll-mt-24">
      <Heading
        eyebrow="A little introduction"
        title="About me"
        number="01 / 04"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#0B0B0B] p-7 md:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full border border-[#D71920]/25" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#D71920]/20" />

        <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D71920]/50 px-4 py-2 text-xs font-medium tracking-wide text-[#D71920]">
              <Sparkles size={14} />
              B.Tech STUDENT · DEVELOPER
            </div>

            <p className="max-w-3xl font-serif text-3xl leading-snug text-white md:text-5xl">
              {aboutItems[0] ||
                "I'm Keerthi Priya, a CSE student and developer."}
            </p>

            <div className="mt-8 space-y-3">
              {aboutItems.slice(1).map((item, index) => (
                <p
                  key={index}
                  className="flex max-w-2xl items-start gap-3 text-base leading-8 text-white/70 md:text-lg"
                >
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D71920]" />
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="flex h-32 w-32 items-center justify-center rounded-2xl border border-[#D71920]/50 bg-[#D71920]/10 md:h-40 md:w-40">
            <Terminal
              size={65}
              strokeWidth={1}
              className="text-[#D71920]"
            />
          </div>
        </div>

        <div className="relative mt-10 flex flex-wrap gap-3 border-t border-white/15 pt-7">
          {[
            'Coding',
            'Full-Stack Development',
            'AI / ML',
          ].map((item) => (
            <span
              key={item}
              className="rounded-lg border border-white/20 bg-black px-4 py-2 text-xs text-white/80 transition-colors hover:border-[#D71920] hover:text-white"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  const journeyItems = Array.isArray(journey) ? journey : []

  return (
    <section id="journey" className="sec scroll-mt-24">
      <Heading
        eyebrow="The path so far"
        title="My journey"
        number="02 / 04"
      />

      <div className="relative ml-2 border-l border-[#D71920]/60 md:ml-6">
        {journeyItems.map(([when, title, description], index) => (
          <div
            key={`${title}-${index}`}
            className="relative pb-10 pl-8 last:pb-0 md:pl-14"
          >
            <span className="absolute -left-[7px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#D71920] bg-[#050505]">
              <span className="h-1 w-1 rounded-full bg-[#D71920]" />
            </span>

            <div className="group rounded-xl border border-white/15 bg-[#0B0B0B] p-6 transition-all duration-300 hover:border-[#D71920] md:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold tracking-wider text-[#D71920]">
                  {when}
                </span>

                <span className="font-mono text-xs text-white/35">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-serif text-2xl text-white md:text-3xl">
                {title}
              </h3>

              <p className="mt-3 max-w-2xl leading-7 text-white/65">
                {description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-white/40 transition-colors group-hover:text-[#D71920]">
                <ArrowUpRight size={14} />
                MILESTONE
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Skills() {
  const categories = Object.keys(skills || {})
  const [cat, setCat] = useState(categories[0] || '')

  const rawSkills = skills?.[cat] || []

  const skillList = Array.isArray(rawSkills)
    ? rawSkills
    : String(rawSkills)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)

  return (
    <section id="skills" className="sec scroll-mt-24">
      <Heading
        eyebrow="What I work with"
        title="Technical toolbox"
        number="03 / 04"
      />

      <div className="overflow-hidden rounded-2xl border border-white/20 bg-[#0B0B0B]">
        <div className="border-b border-white/15 p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D71920]/40 bg-[#D71920]/10 text-[#D71920]">
              <Code2 size={21} />
            </div>

            <div>
              <h3 className="font-serif text-xl text-white">
                My development stack
              </h3>

              <p className="mt-1 text-xs text-white/45">
                Technologies and tools I work with
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-[230px_1fr]">
          <div className="flex gap-2 overflow-x-auto border-b border-white/15 p-4 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:p-6">
            {categories.map((category) => {
              const active = cat === category

              return (
                <button
                  key={category}
                  onClick={() => setCat(category)}
                  aria-pressed={active}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all duration-200 ${
                    active
                      ? 'border-[#D71920] bg-[#D71920] text-white'
                      : 'border-white/15 bg-[#050505] text-white/65 hover:border-[#D71920] hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  {active && <ArrowUpRight size={15} />}
                </button>
              )
            })}
          </div>

          <div className="min-w-0 p-5 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#D71920]">
                  Selected category
                </p>

                <h3 className="mt-2 font-serif text-2xl text-white">
                  {cat || 'Technologies'}
                </h3>
              </div>

              <span className="font-mono text-sm text-white/40">
                {String(skillList.length).padStart(2, '0')} skills
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {skillList.map((skill, index) => {
                const logo = getLogo(skill)

                return (
                  <div
                    key={`${skill}-${index}`}
                    className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-xl border border-black bg-white p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D71920] hover:shadow-[0_0_18px_rgba(215,25,32,0.18)]"
                  >
                    {logo ? (
                      <img
                        src={`https://cdn.simpleicons.org/${logo}`}
                        alt={`${skill} logo`}
                        loading="lazy"
                        className="h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none'

                          const fallback =
                            event.currentTarget.nextElementSibling

                          if (fallback) {
                            fallback.style.display = 'block'
                          }
                        }}
                      />
                    ) : null}

                    <span
                      className="hidden text-2xl"
                      aria-hidden="true"
                    >
                      {getSkillEmoji(skill)}
                    </span>

                    <span className="text-sm font-semibold text-black">
                      {skill}
                    </span>
                  </div>
                )
              })}
            </div>

            {skillList.length === 0 && (
              <p className="py-12 text-center text-sm text-white/45">
                No technologies added to this category yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Achievements() {
  const achievementItems = Array.isArray(achievements)
    ? achievements
    : []

  return (
    <section id="achievements" className="sec scroll-mt-24">
      <Heading
        eyebrow="Milestones and recognition"
        title="Achievements"
        number="04 / 04"
      />

      <div className="grid gap-4 md:grid-cols-2">
        {achievementItems.map(([highlight, description], index) => (
          <div
            key={`${highlight}-${index}`}
            className="group relative overflow-hidden rounded-xl border border-white/20 bg-[#0B0B0B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D71920] md:p-8"
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-white/[0.08] transition-colors group-hover:border-[#D71920]/30" />

            <div className="relative">
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D71920]/40 bg-[#D71920]/10 text-[#D71920]">
                  {index === 0 ? (
                    <Trophy size={21} />
                  ) : index === 1 ? (
                    <GraduationCap size={21} />
                  ) : (
                    <Star size={21} />
                  )}
                </div>

                <span className="font-mono text-xs text-white/35">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-serif text-4xl font-bold text-[#D71920] md:text-5xl">
                {highlight}
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/65 md:text-base">
                {description}
              </p>

              <div className="mt-7 flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 transition-colors group-hover:text-[#D71920]">
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
