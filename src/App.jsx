import { useEffect, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Menu, X, Mail, Download, ExternalLink, ArrowRight, Briefcase, GraduationCap, CheckCircle2, ArrowUp, MapPin } from 'lucide-react'
import { profile, stats, about, skills, experience, projects, education, certifications } from './data'

const card = 'rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition hover:border-indigo-400/40'
const button = 'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300'
const primary = `${button} bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 hover:opacity-90`
const secondary = `${button} border border-white/20 hover:bg-white/10`
const external = { target: '_blank', rel: 'noopener noreferrer' }

// lucide-react v1 has no brand icons, so these two are inline SVGs.
const GitHubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
  </svg>
)
const LinkedInIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)

function Section({ id, title, eyebrow, children }) {
  return (
    <motion.section id={id} className="py-16"
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5 }}>
      {eyebrow && <p className="mb-2 text-sm font-medium uppercase tracking-widest text-cyan-300">{eyebrow}</p>}
      <h2 className="mb-8 text-2xl font-bold sm:text-3xl">{title}</h2>
      {children}
    </motion.section>
  )
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-200">{t}</li>
      ))}
    </ul>
  )
}

function Points({ items }) {
  return (
    <ul className="space-y-2 text-sm text-slate-300">
      {items.map((p) => (
        <li key={p} className="flex gap-2">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}

function Socials({ className = '' }) {
  const items = [
    profile.github && { href: profile.github, label: 'GitHub', icon: <GitHubIcon /> },
    profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedInIcon /> },
    profile.email && { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail size={18} /> },
  ].filter(Boolean)
  return (
    <div className={`flex gap-3 ${className}`}>
      {items.map((i) => (
        <a key={i.label} href={i.href} aria-label={i.label} title={i.label}
          {...(i.href.startsWith('http') ? external : {})}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300">
          {i.icon}
        </a>
      ))}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']
  const links = nav.map((n) => (
    <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}
      className="text-sm text-slate-300 transition hover:text-white">{n}</a>
  ))
  const resumeProps = { href: profile.resume, download: profile.resumeFileName || true }

  return (
    <MotionConfig reducedMotion="user">
      {/* background glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute top-1/2 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">
        Skip to content
      </a>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#070b16]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs">{profile.initials}</span>
            {profile.name}
          </a>
          <div className="hidden items-center gap-6 md:flex">
            {links}
            {profile.resume && <a {...resumeProps} className="rounded-full border border-cyan-300/40 px-4 py-1.5 text-sm text-cyan-200 hover:bg-cyan-300/10">Resume</a>}
          </div>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && <div className="flex flex-col gap-4 px-5 pb-5 md:hidden">{links}</div>}
      </header>

      <main id="main" className="mx-auto max-w-5xl px-5">
        <motion.div id="top" className="py-20 sm:py-28" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to Python backend roles
          </p>
          <p className="mb-3 text-lg text-cyan-300">Hi, I'm {profile.name}</p>
          <h1 className="bg-gradient-to-r from-indigo-300 via-sky-300 to-cyan-300 bg-clip-text pb-2 text-4xl font-extrabold text-transparent sm:text-6xl">
            {profile.role}
          </h1>
          <p className="mt-3 font-mono text-sm text-slate-400">{profile.focus}</p>
          {profile.location && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin size={15} className="text-cyan-300" aria-hidden="true" /> {profile.location}
            </p>
          )}
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className={primary}>View projects <ArrowRight size={16} /></a>
            {profile.resume && <a {...resumeProps} className={secondary}><Download size={16} /> Download resume</a>}
            <Socials className="sm:ml-2" />
          </div>

          {stats.length > 0 && (
            <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <dt className="text-xs text-slate-400">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-bold text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </motion.div>

        <Section id="about" eyebrow="Who I am" title="About">
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300">{about}</p>
        </Section>

        <Section id="skills" eyebrow="Toolkit" title="Skills">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group} className={card}>
                <h3 className="mb-3 font-semibold">{s.group}</h3>
                <Tags items={s.items} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="Where I've worked" title="Experience">
          <ol className="relative space-y-6 border-l border-white/10 pl-6">
            {experience.map((e) => (
              <li key={e.company + e.title} className="relative">
                <span className="absolute -left-[37px] top-6 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500">
                  <Briefcase size={12} aria-hidden="true" />
                </span>
                <div className={card}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{e.title}</h3>
                    {e.period && <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">{e.period}</span>}
                  </div>
                  <p className="mb-4 text-sm text-indigo-200">{e.company}</p>
                  {e.points.length > 0 && <Points items={e.points} />}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" eyebrow="What I've built" title="Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <motion.article key={p.name} whileHover={{ y: -6 }} className={`${card} flex flex-col gap-4`}>
                <div>
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-cyan-200">{p.summary}</p>
                </div>
                {p.points?.length > 0 && <Points items={p.points} />}
                <div className="mt-auto pt-2"><Tags items={p.stack} /></div>
                {(p.code || p.demo) && (
                  <div className="flex flex-wrap gap-3 text-sm">
                    {p.demo && <a href={p.demo} {...external} className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 font-semibold text-white hover:opacity-90">Live demo <ExternalLink size={14} /></a>}
                    {p.code && <a href={p.code} {...external} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-cyan-200 hover:bg-white/10"><GitHubIcon size={14} /> Code</a>}
                  </div>
                )}
                {p.demo && p.demoNote && <p className="text-xs text-slate-500">{p.demoNote}</p>}
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Background" title={certifications.length ? 'Education and certifications' : 'Education'}>
          <div className="grid gap-4 md:grid-cols-3">
            {education.map((e) => (
              <div key={e.degree} className={card}>
                <GraduationCap className="mb-3 text-cyan-300" aria-hidden="true" />
                <h3 className="font-semibold">{e.degree}</h3>
                {e.school && <p className="mt-1 text-sm text-slate-300">{e.school}</p>}
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {e.period && <span className="rounded-full bg-white/5 px-2.5 py-1 text-slate-400">{e.period}</span>}
                  {e.score && <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-emerald-200">{e.score}</span>}
                </div>
              </div>
            ))}
          </div>
          {certifications.length > 0 && (
            <ul className="mt-5 list-disc pl-5 text-slate-300">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          )}
        </Section>

        <Section id="contact" eyebrow="Get in touch" title="Contact">
          <div className={`${card} flex flex-col gap-6 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 sm:p-10`}>
            <p className="max-w-2xl text-lg text-slate-200">
              I'm looking for Python backend developer roles. If you have an opening or a project, I'd be glad to hear from you.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
              {profile.email && <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 break-all font-mono text-cyan-300 hover:underline"><Mail size={16} aria-hidden="true" /> {profile.email}</a>}
              {profile.location && <span className="inline-flex items-center gap-2 text-slate-300"><MapPin size={16} className="text-cyan-300" aria-hidden="true" /> {profile.location}</span>}
            </div>
            <div className="flex flex-wrap gap-3">
              {profile.email && <a href={`mailto:${profile.email}`} className={primary}><Mail size={16} /> Email me</a>}
              {profile.linkedin && <a href={profile.linkedin} {...external} className={secondary}><LinkedInIcon size={16} /> LinkedIn</a>}
              {profile.github && <a href={profile.github} {...external} className={secondary}><GitHubIcon size={16} /> GitHub</a>}
              {profile.resume && <a {...resumeProps} className={secondary}><Download size={16} /> Resume</a>}
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.</span>
          <Socials />
        </div>
      </footer>

      {scrolled && (
        <a href="#top" aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg">
          <ArrowUp size={18} />
        </a>
      )}
    </MotionConfig>
  )
}
