




import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import Shot from '../components/Shot'
import { ArrowUpRight } from 'lucide-react'

const projectTitleStyle =
  'font-serif text-4xl font-medium italic leading-[0.95] tracking-[-0.04em] text-[#D71920] md:text-5xl'

const projectTaglineStyle =
  'mt-3 font-serif text-xl font-medium italic leading-tight tracking-[-0.04em] text-[#D71920] md:text-2xl'

const caseStudyButtonStyle = {
  backgroundColor: '#D71920',
  color: '#F5F0E8',
  clipPath:
    'polygon(0 0, 94% 0, 100% 22%, 100% 100%, 6% 100%, 0 78%)',
}

export default function Projects() {
  return (
    <section id="projects" className="sec">

      <h2 className="h2">Selected projects</h2>

      {projects.map((p, i) => (
        <article
          key={p.slug}
          className="mb-20 grid items-center gap-6 md:grid-cols-12"
        >

          {/* Project screenshot */}

          <Link
            to={`/projects/${p.slug}`}
            aria-label={`Open ${p.title} case study`}
            className={`group block aspect-video overflow-hidden border border-ink md:col-span-8 ${
              i % 2 ? 'md:order-2' : ''
            }`}
          >
            <Shot
              p={p}
              n={1}
              className="transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Project information */}

          <div className="md:col-span-4">

            {/* Project name - Malyala typography */}

            <h3 className={projectTitleStyle}>
              {p.title}
            </h3>

            {/* Project tagline - matching typography */}

            <p className={projectTaglineStyle}>
              {p.tagline}
            </p>

            <p className="mt-4">
              {p.overview}
            </p>

            {/* Technologies */}

            <ul className="my-5 flex flex-wrap gap-2">
              {p.tech.slice(0, 6).map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>

            {/* Read case study - Explore My Work button design */}

            <Link
              to={`/projects/${p.slug}`}
              className="group inline-flex min-h-14 items-center gap-4 px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#F5F0E8]"
              style={caseStudyButtonStyle}
            >
              Read case study

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>
        </article>
      ))}
    </section>
  )
}

