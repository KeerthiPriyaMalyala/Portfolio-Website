





const screenshots = import.meta.glob(
  '../assets/screenshot *.png',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

const screenshotRanges = {
  finora: { start: 1, count: 11 },
  astraos: { start: 12, count: 17 },

}

export default function Shot({
  p,
  n,
  className = '',
  thumbnail = false,
}) {
  const slug = (p?.slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')

  const range = screenshotRanges[slug]
  const actualNumber = range ? range.start + n - 1 : n
  const total = range?.count || 0

  const filename = `../assets/screenshot ${actualNumber}.png`
  const src = screenshots[filename]

  return (
    <div
      className={`group relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0B0B] ${
        thumbnail
          ? 'min-h-0 rounded-none p-0'
          : 'min-h-[240px] rounded-xl border border-white/15 p-2'
      } ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={`${p.title} screenshot ${n}`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-contain ${
            thumbnail
              ? 'rounded-none'
              : 'rounded-lg transition-transform duration-500 group-hover:scale-[1.02]'
          }`}
        />
      ) : (
        <div className="flex h-full min-h-0 w-full flex-col items-center justify-center gap-2 text-center">
          <span className="text-2xl text-[#D71920]">▧</span>
          <p className="text-sm text-white/70">
            Screenshot {actualNumber} not found
          </p>
        </div>
      )}

      {!thumbnail && (
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-md border border-white/10 bg-[#050505]/90 px-3 py-1 text-[10px] tracking-widest text-white/60">
          {String(n).padStart(2, '0')} / {total || '??'}
        </span>
      )}
    </div>
  )
}
