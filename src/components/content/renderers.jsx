// Per-category content renderers used inside the signboard popup.
// Body copy uses a clean, readable font (font-clean) so content stays legible,
// while small labels lean on the retro vibe.

function SectionIntro({ children }) {
  if (!children) return null
  return (
    <p className="mb-5 font-clean text-[15px] leading-relaxed text-wood-900/80">
      {children}
    </p>
  )
}

function OpenLink({ href, children, accent, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`focus-pixel inline-flex items-center gap-1.5 font-clean font-semibold transition-transform duration-150 hover:translate-x-0.5 ${className}`}
      style={{ color: accent.dark }}
    >
      {children}
    </a>
  )
}

/* ----------------------------- VIDEOS ----------------------------------- */
export function VideosContent({ content, accent }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3 border-b-2 border-wood-700/30 pb-3">
        <SectionIntro>{content.intro}</SectionIntro>
        {content.channelUrl && (
          <OpenLink href={content.channelUrl} accent={accent} className="shrink-0 text-sm">
            {content.channelHandle} →
          </OpenLink>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {content.videos.map((v) => (
          <a
            key={v.title}
            href={v.url}
            target="_blank"
            rel="noreferrer noopener"
            className="focus-pixel group block overflow-hidden border-2 border-wood-800 bg-wood-900/5 outline-none transition-transform duration-150 hover:-translate-y-1"
            style={{ boxShadow: '3px 3px 0 rgba(44,26,14,0.35)' }}
          >
            <div className="relative aspect-video overflow-hidden bg-wood-900">
              <img
                src={`https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              {/* play badge */}
              <span
                className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-white/80 text-white"
                style={{ background: 'rgba(180,30,30,0.85)' }}
              >
                ▶
              </span>
              {v.length && (
                <span className="absolute bottom-1 right-1 bg-black/80 px-1.5 py-0.5 font-clean text-[11px] font-semibold text-white">
                  {v.length}
                </span>
              )}
            </div>
            <div className="p-2.5">
              <h3 className="font-clean text-[14px] font-semibold leading-snug text-wood-900">
                {v.title}
              </h3>
              {(v.role || v.channel || v.views) && (
                <p className="mt-1 font-clean text-[12px] text-wood-800/70">
                  {v.role ? `${v.role} · ` : ''}
                  {v.channel || v.views}
                </p>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

/* ----------------------------- SOCIAL ----------------------------------- */
export function SocialContent({ content, accent }) {
  return (
    <div>
      <SectionIntro>{content.intro}</SectionIntro>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {content.links.map((l) => (
          <a
            key={l.platform}
            href={l.url}
            target="_blank"
            rel="noreferrer noopener"
            className="focus-pixel group flex items-center gap-3 border-2 border-wood-800 bg-parchment-100/60 p-3 outline-none transition-transform duration-150 hover:-translate-y-1"
            style={{ boxShadow: '3px 3px 0 rgba(44,26,14,0.35)' }}
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-wood-800 text-xl"
              style={{ background: accent.sign }}
            >
              {l.emoji}
            </span>
            <div className="min-w-0">
              <div className="font-clean text-[15px] font-bold text-wood-900">{l.platform}</div>
              <div className="truncate font-clean text-[13px] text-wood-800/80">{l.handle}</div>
            </div>
            <div className="ml-auto flex shrink-0 flex-col items-end gap-1">
              {l.stat && (
                <span className="whitespace-nowrap font-clean text-[12px] font-semibold text-wood-800/70">
                  {l.stat}
                </span>
              )}
              <span className="font-pixel text-[10px] text-wood-700 transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

/* --------------------------- TIMELINE ----------------------------------- */
export function TimelineContent({ content, accent }) {
  return (
    <div>
      <SectionIntro>{content.intro}</SectionIntro>
      <ol className="relative ml-3 border-l-4 border-wood-700/40">
        {content.items.map((it) => (
          <li key={it.title} className="mb-6 ml-6 last:mb-0">
            <span
              className="absolute -left-[13px] flex h-5 w-5 items-center justify-center border-2 border-wood-900"
              style={{ background: accent.sign }}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="font-clean text-[16px] font-bold text-wood-900">{it.title}</h3>
              <span
                className="border border-wood-800/40 px-1.5 py-0.5 font-clean text-[11px] font-semibold"
                style={{ background: accent.sign, color: '#3a2416' }}
              >
                {it.period}
              </span>
            </div>
            <div className="font-clean text-[13px] font-semibold text-wood-800/80">{it.place}</div>
            {it.note && (
              <div className="font-clean text-[12px] italic text-wood-800/60">{it.note}</div>
            )}
            {it.bullets ? (
              <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-wood-700">
                {it.bullets.map((b, i) => (
                  <li key={i} className="font-clean text-[14px] leading-relaxed text-wood-900/80">
                    {b}
                  </li>
                ))}
              </ul>
            ) : (
              it.description && (
                <p className="mt-1 font-clean text-[14px] leading-relaxed text-wood-900/80">
                  {it.description}
                </p>
              )
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* --------------------------- PROJECTS ----------------------------------- */
export function ProjectsContent({ content, accent }) {
  return (
    <div>
      <SectionIntro>{content.intro}</SectionIntro>
      <div className="flex flex-col gap-5">
        {content.items.map((p) => (
          <article
            key={p.title}
            className="overflow-hidden border-2 border-wood-800 bg-parchment-100/50"
            style={{ boxShadow: '4px 4px 0 rgba(44,26,14,0.35)' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr]">
              <div className="aspect-video overflow-hidden bg-wood-900 sm:aspect-auto">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-clean text-[17px] font-bold text-wood-900">{p.title}</h3>
                <p className="mt-1.5 font-clean text-[14px] leading-relaxed text-wood-900/80">
                  {p.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-wood-800/50 px-1.5 py-0.5 font-clean text-[11px] font-semibold text-wood-900"
                      style={{ background: accent.sign }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <OpenLink href={p.link} accent={accent} className="mt-3 text-sm">
                    View project →
                  </OpenLink>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------ ABOUT ----------------------------------- */
export function AboutContent({ content, accent }) {
  return (
    <div>
      <div className="mb-5 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <img
          src={content.portrait}
          alt={content.name}
          className="pixelated h-24 w-24 shrink-0 border-4 border-wood-800 object-cover"
          style={{ boxShadow: `0 0 18px ${accent.glow}66` }}
        />
        <div className="text-center sm:text-left">
          <h3 className="font-pixel text-sm text-wood-900">{content.name}</h3>
          <p className="mt-2 font-clean text-[14px] font-semibold" style={{ color: accent.dark }}>
            {content.role}
          </p>
        </div>
      </div>

      {content.bio.map((para, i) => (
        <p key={i} className="mb-3 font-clean text-[15px] leading-relaxed text-wood-900/85">
          {para}
        </p>
      ))}

      <div className="mt-5 border-t-2 border-wood-700/30 pt-4">
        <h4 className="mb-3 font-pixel text-[10px] text-wood-800">GET IN TOUCH</h4>
        <div className="flex flex-wrap justify-center gap-2.5">
          {content.contacts.map((c) => (
            <a
              key={c.label}
              href={c.url}
              target={c.url.startsWith('http') || c.url.endsWith('.pdf') ? '_blank' : undefined}
              rel="noreferrer noopener"
              className="focus-pixel flex w-full items-center gap-2 border-2 border-wood-800 bg-parchment-100/60 p-2.5 outline-none transition-transform duration-150 hover:-translate-y-1 sm:w-[calc(50%-5px)]"
              style={{ boxShadow: '3px 3px 0 rgba(44,26,14,0.35)' }}
            >
              <span className="shrink-0 text-lg">{c.emoji}</span>
              <div className="min-w-0">
                <div className="font-clean text-[11px] font-bold uppercase tracking-wide text-wood-800/70">
                  {c.label}
                </div>
                <div className="font-clean text-[13px] font-semibold leading-snug text-wood-900 [overflow-wrap:anywhere]">
                  {c.value}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
