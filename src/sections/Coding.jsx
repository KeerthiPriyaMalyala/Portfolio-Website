


import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const colors = [
  '#161B22',
  '#0E4429',
  '#006D32',
  '#26A641',
  '#39D353',
]

// Extract the actual username from the LeetCode profile URL.
const leetcodeUsername = profile.leetcode
  .split('/')
  .filter(Boolean)
  .pop()

function useContributionData(url) {
  const [days, setDays] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        setLoading(true)
        setError(false)

        const response = await fetch(url, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load contributions')
        }

        const result = await response.json()

        if (
          result.status !== 'success' ||
          !Array.isArray(result.data?.dailyContributions)
        ) {
          throw new Error('Invalid contribution data')
        }

        setDays(result.data.dailyContributions)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    load()

    return () => controller.abort()
  }, [url])

  return { days, loading, error }
}

function ContributionCalendar({ days, loading, error }) {
  if (loading) {
    return (
      <p className="p-8 text-center text-sm text-white/60">
        Loading real contribution activity...
      </p>
    )
  }

  if (error || !days.length) {
    return (
      <p className="p-8 text-center text-sm text-white/60">
        Contribution activity is temporarily unavailable.
        Please visit the profile directly.
      </p>
    )
  }

  const firstDate = new Date(`${days[0].date}T12:00:00`)
  const padding = firstDate.getDay()

  const cells = [
    ...Array.from({ length: padding }, (_, index) => ({
      empty: true,
      id: `empty-${index}`,
    })),
    ...days,
  ]

  // Arrange contributions into Sunday-to-Saturday week columns.
  const weeks = []

  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7))
  }

  // Find the month label for each week.
  const monthLabels = weeks.map((week, index) => {
    const actualDays = week.filter(day => !day.empty)

    if (!actualDays.length) return null

    const date = new Date(`${actualDays[0].date}T12:00:00`)

    if (index === 0 || date.getDate() <= 7) {
      return date.toLocaleString('en-US', {
        month: 'short',
      })
    }

    return null
  })

  return (
    <div className="overflow-x-auto">
      <div className="min-w-max">

        {/* Month labels */}
        <div className="mb-3 flex ml-[40px]">
          {weeks.map((week, index) => (
            <div
              key={index}
              className="w-4 shrink-0 text-[10px] text-white/60"
            >
              {monthLabels[index] && (
                <span className="whitespace-nowrap">
                  {monthLabels[index]}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-2">

          {/* Weekday labels */}
          <div className="flex w-8 shrink-0 flex-col justify-between py-1 text-[10px] text-white/50">
            <span>Sun</span>
            <span>Tue</span>
            <span>Thu</span>
            <span>Sat</span>
          </div>

          {/* Contribution squares */}
          <div className="flex gap-[4px]">
            {weeks.map((week, weekIndex) => (
              <div
                key={weekIndex}
                className="flex flex-col gap-[4px]"
              >
                {Array.from({ length: 7 }, (_, dayIndex) => {
                  const day = week[dayIndex]

                  return (
                    <div
                      key={day?.date ?? `empty-${weekIndex}-${dayIndex}`}
                      title={
                        day && !day.empty
                          ? `${day.date}: ${day.count} submissions`
                          : ''
                      }
                      className="h-3 w-3 rounded-[2px] transition-transform hover:scale-125"
                      style={{
                        backgroundColor:
                          !day || day.empty
                            ? 'transparent'
                            : colors[
                                Math.min(
                                  4,
                                  Math.max(0, Number(day.level) || 0)
                                )
                              ],
                      }}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Activity legend */}
        <div className="mt-5 flex items-center justify-end gap-2 text-[10px] text-white/50">
          Less

          {colors.map(color => (
            <span
              key={color}
              className="h-3 w-3 rounded-[2px]"
              style={{ backgroundColor: color }}
            />
          ))}

          More
        </div>
      </div>
    </div>
  )
}

export default function Coding() {
  const leetcode = useContributionData(
    `https://leetcode-stats.tashif.codes/${leetcodeUsername}/heatmap?view=last_365`
  )

  const [githubFailed, setGithubFailed] = useState(false)

  const githubChart =
    `https://gh-heat.anishroy.com/api/${profile.githubUser}/svg?theme=green&darkMode=true`

  const buttonClass =
    'group inline-flex min-h-14 items-center gap-4 px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#171717]'

  const buttonStyle = {
    backgroundColor: '#D71920',
    color: '#F5F0E8',
    clipPath:
      'polygon(0 0, 94% 0, 100% 22%, 100% 100%, 6% 100%, 0 78%)',
  }

  return (
    <section id="coding" className="sec">

      {/* Section heading */}
      <div className="mb-14">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red">
          The consistency behind the code
        </p>

        <h2 className="font-serif text-5xl font-medium leading-[0.95] tracking-[-0.05em] md:text-7xl">
          Code. <span className="italic text-[#D71920]">Commit.</span>
          <br />
          Repeat.
        </h2>

        

        <p className="mt-7 font-serif text-3xl font-medium md:text-4xl">
          <span className="text-[#D71920]">{profile.solved}</span>{' '}
          problems solved
        </p>

        <p className="mt-1 text-sm text-[#F5F0E8]">
          Across multiple coding platforms.
        </p>
      </div>

      {/* LeetCode */}
      <div className="mb-20">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D71920]">
          01 / Problem solving
        </p>

        <h3 className="font-serif text-3xl font-medium md:text-4xl">
          LeetCode
        </h3>

        <br/>

        <div className="border border-[#26352B] bg-[#0D1117] p-5 md:p-7">
          <ContributionCalendar {...leetcode} />
        </div>

        <div className="mt-8">
          <a
            href={profile.leetcode}
            target="_blank"
            rel="noreferrer"
            className={buttonClass}
            style={buttonStyle}
          >
            Visit LeetCode

            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* GitHub */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D71920]">
          02 / Building in public
        </p>

        <h3 className="font-serif text-3xl font-medium md:text-4xl">
          GitHub
        </h3>

       <br/>

        <div className="overflow-x-auto border border-[#26352B] bg-[#0D1117] p-5 md:p-7">
          {githubFailed ? (
            <p className="p-6 text-center text-sm text-white/60">
              GitHub activity is temporarily unavailable.
              Visit my profile to see my activity.
            </p>
          ) : (
            <img
              src={githubChart}
              alt="GitHub contribution calendar with dark theme"
              loading="lazy"
              onError={() => setGithubFailed(true)}
              className="block h-auto w-full min-w-[900px]"
            />
          )}
        </div>

        <div className="mt-8">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={buttonClass}
            style={buttonStyle}
          >
            Visit GitHub

            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>
        </div>
      </div>

    </section>
  )
}
