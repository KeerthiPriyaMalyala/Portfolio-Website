



import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  X,
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react'

import { projects } from '../data/projects'
import Shot from '../components/Shot'
import NotFound from './NotFound'

const screenshotRanges = {
  finora: { start: 1, count: 11 },
  astraos: { start: 12, count: 17 },
  
}

const normalizeSlug = (slug = '') =>
  slug.toLowerCase().replace(/[^a-z0-9]/g, '')

const getScreenshotCount = (p) =>
  screenshotRanges[normalizeSlug(p.slug)]?.count || 11

const isPlaceholder = (value) =>
  typeof value === 'string' && value.trim().startsWith('[Add:')

const hasContent = (value) => {
  if (!value) return false

  if (typeof value === 'string') {
    return !isPlaceholder(value)
  }

  if (Array.isArray(value)) {
    return value.some((item) => {
      if (typeof item === 'string') return !isPlaceholder(item)
      return Boolean(item)
    })
  }

  return true
}

const cutCornerStyle = {
  clipPath:
    'polygon(0 0, 94% 0, 100% 22%, 100% 100%, 6% 100%, 0 78%)',
}

function Section({ title, children }) {
  return (
    <section className="grid gap-5 border-t border-white/20 py-9 md:grid-cols-[1fr_2fr]">
      <h2 className="text-2xl font-medium text-white md:text-3xl">
        {title}
      </h2>

      <div className="min-w-0 text-white/80">
        {children}
      </div>
    </section>
  )
}

function BulletList({ items }) {
  const visibleItems = (items || []).filter((item) => {
    if (typeof item === 'string') return !isPlaceholder(item)
    return Boolean(item)
  })

  if (!visibleItems.length) return null

  return (
    <ul className="space-y-3">
      {visibleItems.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-3 text-base leading-7"
        >
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#D71920]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function BackButton() {
  return (
    <Link
      to="/#projects"
      className="group inline-flex min-h-14 items-center gap-3 bg-[#D71920] px-6 py-4 text-sm font-semibold text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#F5F0E8]"
      style={cutCornerStyle}
    >
      <ArrowLeft
        size={17}
        className="transition-transform duration-300 group-hover:-translate-x-1"
      />
      Back to projects
    </Link>
  )
}

function Gallery({ p }) {
  const [i, setI] = useState(0)
  const box = useRef(null)

  const totalShots = getScreenshotCount(p)

  const go = (direction) => {
    setI((current) =>
      (current + direction + totalShots) % totalShots
    )
  }

  const arrows = (
    <div className="flex items-center justify-between gap-3 py-4">
      <button
        type="button"
        className="rounded-full border border-white/30 p-3 text-white transition hover:border-[#D71920] hover:text-[#D71920]"
        aria-label="Previous screenshot"
        onClick={() => go(-1)}
      >
        <ChevronLeft size={20} />
      </button>

      <p className="text-center text-sm text-white/70">
        <span className="text-white">{p.title}</span>
        <span className="text-[#D71920]">
          {' '}— {p.captions?.[i] || `Screen ${i + 1}`} (
          {String(i + 1).padStart(2, '0')} / {totalShots})
        </span>
      </p>

      <button
        type="button"
        className="rounded-full border border-white/30 p-3 text-white transition hover:border-[#D71920] hover:text-[#D71920]"
        aria-label="Next screenshot"
        onClick={() => go(1)}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  )

  return (
    <section>
      <button
        type="button"
        className="block aspect-video w-full overflow-hidden rounded-xl border border-white/60 bg-[#0B0B0B] p-2 transition-all duration-300 hover:border-white"
        aria-label="Expand screenshot"
        onClick={() => box.current?.showModal()}
      >
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="h-full w-full overflow-hidden rounded-lg"
        >
          <Shot
            p={p}
            n={i + 1}
            className="h-full w-full"
          />
        </motion.div>
      </button>

      {arrows}

      <dialog
        ref={box}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') go(-1)
          if (event.key === 'ArrowRight') go(1)
        }}
        className="w-[95vw] max-w-6xl rounded-xl border border-white/40 bg-[#080808] p-4 text-white backdrop:bg-black/90"
      >
        <button
          type="button"
          className="mb-3 ml-auto flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm text-white transition hover:border-[#D71920] hover:text-[#D71920]"
          onClick={() => box.current?.close()}
        >
          <X size={16} />
          Close
        </button>

        <div className="h-[60vh] rounded-lg border border-white/50 p-2">
          <Shot
            p={p}
            n={i + 1}
            className="h-full w-full"
          />
        </div>

        {arrows}
      </dialog>
    </section>
  )
}

function TechTable({ items }) {
  if (!items?.length) return null

  return (
    <div className="overflow-x-auto rounded-xl border border-white/20">
      <table className="w-full min-w-[500px] text-left text-sm">
        <thead className="bg-white/5 text-[#D71920]">
          <tr>
            <th className="px-4 py-4">Layer</th>
            <th className="px-4 py-4">Technology</th>
            <th className="px-4 py-4">Purpose</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="border-t border-white/10">
              <td className="px-4 py-4 font-medium text-white">
                {item.layer}
              </td>
              <td className="px-4 py-4 text-[#D71920]">
                {item.technology}
              </td>
              <td className="px-4 py-4 text-white/70">
                {item.purpose}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ChallengeTable({ items }) {
  const visibleItems = (items || []).filter(
    (item) =>
      item.challenge &&
      item.solution &&
      !isPlaceholder(item.challenge) &&
      !isPlaceholder(item.solution)
  )

  if (!visibleItems.length) return null

  return (
    <div className="space-y-4">
      {visibleItems.map((item, index) => (
        <div
          key={index}
          className="grid gap-3 rounded-xl border border-white/15 bg-white/[0.025] p-5 md:grid-cols-2"
        >
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#D71920]">
              Challenge
            </p>
            <p className="leading-7 text-white/80">
              {item.challenge}
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#D71920]">
              Solution
            </p>
            <p className="leading-7 text-white/80">
              {item.solution}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

function DemoAccount({ account }) {
  const [copied, setCopied] = useState(false)

  if (!account) return null

  const copyCredentials = async () => {
    try {
      await navigator.clipboard.writeText(
        `Email: ${account.email}\nPassword: ${account.password}`
      )
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="rounded-xl border border-white/20 bg-white/[0.025] p-5 sm:p-6">
      <p className="mb-5 text-sm text-white/60">
        {account.note}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#D71920]">
            Name
          </p>
          <p className="mt-2 text-white">{account.name}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-[#D71920]">
            Email
          </p>
          <p className="mt-2 break-all text-white">{account.email}</p>
        </div>

        <div className="sm:col-span-2">
          <p className="text-xs uppercase tracking-widest text-[#D71920]">
            Password
          </p>
          <p className="mt-2 break-all font-mono text-white">
            {account.password}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={copyCredentials}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm text-white transition hover:border-[#D71920] hover:text-[#D71920]"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? 'Copied credentials' : 'Copy demo credentials'}
      </button>
    </div>
  )
}

function DemoStats({ stats }) {
  if (!stats?.length) return null

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-white/20 bg-white/[0.025] p-4"
        >
          <p className="text-xs text-white/50">
            {stat.label}
          </p>
          <p className="mt-2 text-xl font-semibold text-[#D71920] sm:text-2xl">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export default function Project() {
  const { slug } = useParams()
  const p = projects.find((project) => project.slug === slug)

  useEffect(() => {
    document.title = p
      ? `${p.title} | Keerthi Priya Malyala`
      : 'Page not found'

    return () => {
      document.title = 'Keerthi Priya Malyala | Full Stack Developer'
    }
  }, [p])

  if (!p) return <NotFound />

  const actionButton =
    'group inline-flex min-h-14 items-center gap-4 px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#F5F0E8]'

  return (
    <article key={slug} className="wrap py-10">
      <BackButton />

      {/* Project heading */}
      <header className="my-8">
        <h1 className="font-serif text-5xl font-medium italic leading-[0.95] tracking-[-0.04em] text-[#D71920] md:text-8xl">
          {p.title}
        </h1>

        <p className="mt-4 font-serif text-2xl font-medium italic leading-tight tracking-[-0.04em] text-[#D71920] md:text-4xl">
          {p.tagline}
        </p>
      </header>

      {/* Project links */}
      <div className="mb-10 flex flex-wrap gap-4">
        {p.live && (
          <a
            className={actionButton}
            style={{
              ...cutCornerStyle,
              backgroundColor: '#D71920',
              color: '#F5F0E8',
            }}
            href={p.live}
            target="_blank"
            rel="noreferrer"
          >
            Open live project
            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        )}

        {p.repo && (
          <a
            className={actionButton}
            style={{
              ...cutCornerStyle,
              backgroundColor: '#D71920',
              color: '#F5F0E8',
            }}
            href={p.repo}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub repository
            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        )}
      </div>

      {/* Screenshot gallery */}
      <Gallery p={p} />

      {/* Project information */}
      <div className="mt-14">

        {hasContent(p.overview) && (
          <Section title="Overview">
            <p className="max-w-3xl text-base leading-8">
              {p.overview}
            </p>
          </Section>
        )}

        {hasContent(p.problem) && (
          <Section title="Problem statement">
            <p className="max-w-3xl text-base leading-8">
              {p.problem}
            </p>
          </Section>
        )}

        {hasContent(p.why) && (
          <Section title="Why I built it">
            <p className="max-w-3xl text-base leading-8">
              {p.why}
            </p>
          </Section>
        )}

        {hasContent(p.objectives) && (
          <Section title="Main objectives">
            <BulletList items={p.objectives} />
          </Section>
        )}

        {hasContent(p.features) && (
          <Section title="Features">
            <BulletList items={p.features} />
          </Section>
        )}

        {hasContent(p.architecture) && (
          <Section title="Architecture">
            <div className="overflow-x-auto rounded-xl border border-white/20 bg-[#080808] p-5">
              <pre className="min-w-max font-mono text-sm leading-7 text-white/80">
                {p.architecture}
              </pre>
            </div>
          </Section>
        )}

        {hasContent(p.workflow) && (
          <Section title="Workflow">
            <ol className="space-y-5">
              {p.workflow.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D71920] text-sm font-semibold text-[#D71920]">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="pt-1 leading-7">{step}</p>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {hasContent(p.techDetails) ? (
          <Section title="Technologies">
            <TechTable items={p.techDetails} />
          </Section>
        ) : hasContent(p.tech) ? (
          <Section title="Technologies">
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {hasContent(p.implementation) && (
          <Section title="My implementation">
            <BulletList items={p.implementation} />
          </Section>
        )}

        {hasContent(p.challenges) && (
          <Section title="Challenges and solutions">
            {Array.isArray(p.challenges) &&
            typeof p.challenges[0] === 'object' ? (
              <ChallengeTable items={p.challenges} />
            ) : (
              <BulletList items={p.challenges} />
            )}
          </Section>
        )}

        {hasContent(p.results) && (
          <Section title="Results and achievements">
            <BulletList items={p.results} />
          </Section>
        )}

        {p.demoStats?.length > 0 && (
          <Section title="Demo statistics">
            <DemoStats stats={p.demoStats} />

            <p className="mt-4 text-sm text-white/50">
              Sample figures from the demo account, not live financial data.
            </p>
          </Section>
        )}

        {p.demoAccount && (
          <Section title="Demo account">
            <DemoAccount account={p.demoAccount} />
          </Section>
        )}

        {hasContent(p.futureImprovements) && (
          <Section title="Future improvements">
            <BulletList items={p.futureImprovements} />
          </Section>
        )}

      </div>

      {/* Bottom navigation */}
      <div className="mt-10">
        <BackButton />
      </div>
    </article>
  )
}
