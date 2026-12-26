import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Lock,
  MousePointerClick,
  Sparkles,
  LayoutTemplate,
} from 'lucide-react';
import labBookProImg from '../assets/lab-book-pro.png';

const PROJECT = {
  name: 'Lab Book Pro',
  category: 'Web Application | UI/UX Design',
  liveUrl: 'https://lab-book-pro.vercel.app/',
  displayHost: 'lab-book-pro.vercel.app',
  description:
    'A web application designed to simplify laboratory booking and academic activity management through a clean, intuitive and user-friendly interface.',
  uxHighlights: [
    { label: 'Clean Interface', icon: LayoutTemplate },
    { label: 'Intuitive Flow', icon: MousePointerClick },
    { label: 'User-Friendly UX', icon: Sparkles },
  ],
};

function Projects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative flex flex-col justify-center overflow-hidden py-12 lg:min-h-[calc(100svh-72px)]"
    >
      {/* Subtle warm ambient gold glows matching Home, About & Skills */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-28 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(214,184,136,0.1)_0%,rgba(217,145,58,0.03)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-12 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(217,145,58,0.08)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-3 text-sm font-medium tracking-[0.2em] text-champagne uppercase">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-champagne-light"
            />
            Projects
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-champagne-light"
            />
          </p>

          <h2
            id="projects-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-5xl"
          >
            Featured{' '}
            <span className="bg-gradient-to-r from-champagne via-[#ebd3aa] to-champagne-light bg-clip-text text-transparent">
              Work
            </span>
          </h2>
        </motion.div>

        {/* Featured Project Showcase */}
        <motion.article
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-obsidian-soft/65 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-8 lg:p-10"
        >
          {/* Subtle top champagne hairline sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Modern Browser Mockup with Actual Live Screenshot */}
            <div className="lg:col-span-7">
              <a
                href={PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${PROJECT.name} live website in a new tab`}
                className="group relative block overflow-hidden rounded-2xl border border-champagne/25 bg-[#0c0e14] shadow-[0_22px_60px_rgba(0,0,0,0.65),0_0_40px_rgba(214,184,136,0.08)] transition-all duration-300 hover:border-champagne/50 hover:shadow-[0_26px_70px_rgba(0,0,0,0.75),0_0_48px_rgba(214,184,136,0.14)]"
              >
                {/* Browser Chrome Header */}
                <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#13151d] px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
                  </div>

                  <div className="mx-auto flex max-w-[260px] flex-1 items-center justify-center gap-1.5 rounded-md border border-white/[0.07] bg-obsidian/70 px-3 py-1 text-[11px] text-ivory-muted">
                    <Lock className="h-3 w-3 shrink-0 text-champagne/80" aria-hidden="true" />
                    <span className="truncate font-mono tracking-tight">
                      {PROJECT.displayHost}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden h-2.5 w-8 sm:block"
                  />
                </div>

                {/* Actual Website Screenshot (1440x900 / 16:10) */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0d14]">
                  <img
                    src={labBookProImg}
                    alt="Screenshot of the Lab Book Pro web application interface"
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out ${
                      prefersReducedMotion ? '' : 'group-hover:scale-[1.03]'
                    }`}
                  />

                  {/* Subtle warm sheen on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-champagne/0 to-champagne/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
              </a>
            </div>

            {/* Right: Project Details & UX Focus */}
            <div className="flex flex-col items-start lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-champagne/30 bg-champagne/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-champagne-light">
                {PROJECT.category}
              </span>

              <h3 className="mt-5 text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
                {PROJECT.name}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-ivory-muted sm:text-base sm:leading-7">
                {PROJECT.description}
              </p>

              {/* Interface & UX Highlights */}
              <div className="mt-7 w-full border-t border-white/[0.08] pt-6">
                <p className="mb-3.5 text-xs font-medium tracking-[0.18em] text-ivory-dim uppercase">
                  Interface &amp; Experience Focus
                </p>

                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {PROJECT.uxHighlights.map(({ label, icon: Icon }) => (
                    <li
                      key={label}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-obsidian/60 px-3 py-2.5 text-xs font-medium text-ivory sm:flex-col sm:items-start sm:gap-2 lg:flex-row lg:items-center lg:gap-2.5 xl:flex-col xl:items-start xl:gap-2"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-champagne"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* View Live Project CTA */}
              <div className="mt-8 w-full sm:w-auto">
                <motion.a
                  href={PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-500/90 via-champagne to-champagne-light px-7 py-3.5 text-sm font-semibold text-obsidian shadow-[0_8px_28px_rgba(214,184,136,0.22)] transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(214,184,136,0.38)] sm:w-auto"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative z-10">View Live Project</span>
                  <ArrowUpRight
                    className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default Projects;
