import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import heroBg from '../assets/hero.webp';
import { RESUME_URL } from '../data/navigation.js';

const NAV_OFFSET = 72;

const ROLES = ['UI/UX Designer', 'Graphic Designer', 'Digital Marketer'];
const ROLE_INTERVAL_MS = 2800;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, ROLE_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const top = Math.max(0, target.offsetTop - NAV_OFFSET);
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <section
      id="home"
      aria-label="Home"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-black pt-24 pb-14 sm:pb-20 lg:items-center lg:pt-24 lg:pb-12"
    >
      {/* Full-width cinematic hero background image (no extra blur, filters, or zoom) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Sabarish R smiling in a softly lit natural background"
          width={1665}
          height={945}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-[66%_18%] sm:object-[66%_18%] lg:object-[70%_20%]"
        />
      </div>

      {/* Smooth dark-to-transparent left-to-right gradient for text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,rgba(10,10,12,0.95)_0%,rgba(10,10,12,0.84)_28%,rgba(10,10,12,0.52)_46%,rgba(10,10,12,0.14)_66%,rgba(10,10,12,0)_82%,rgba(10,10,12,0.38)_100%)] lg:block"
      />

      {/* Mobile & tablet bottom-up gradient keeping the face clear above the text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(10,10,12,0.55)_0%,rgba(10,10,12,0.06)_26%,rgba(10,10,12,0.18)_48%,rgba(10,10,12,0.86)_72%,rgba(10,10,12,0.96)_100%)] lg:hidden"
      />

      {/* Subtle top navbar seam and bottom transition into About */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-obsidian/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-black via-black/55 to-transparent"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex max-w-xl flex-col items-start"
        >
          <motion.p
            variants={fadeUpVariants}
            className="inline-flex items-center gap-3 text-sm font-medium tracking-[0.2em] text-champagne uppercase sm:text-base"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-amber-500/80 to-champagne-light"
            />
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUpVariants}
            className="mt-4 bg-gradient-to-br from-ivory via-[#f6e8ce] to-champagne bg-clip-text text-4xl font-bold tracking-[0.04em] text-transparent sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.05]"
          >
            SABARISH R
          </motion.h1>

          <motion.div
            variants={fadeUpVariants}
            className="mt-4 flex min-h-[2rem] items-center overflow-hidden sm:min-h-[2.25rem]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={ROLES[roleIndex]}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 14, filter: 'blur(4px)' }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, filter: 'blur(0px)' }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -14, filter: 'blur(4px)' }
                }
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg font-medium tracking-wide text-champagne-light/95 sm:text-xl"
              >
                {ROLES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={fadeUpVariants}
            className="mt-5 max-w-lg text-sm leading-relaxed text-ivory-muted sm:text-base"
          >
            I blend creativity, design, and strategy to craft meaningful digital
            experiences, compelling visuals, and impactful brand stories.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          >
            <motion.a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-amber-500/90 via-champagne to-champagne-light px-7 py-3.5 text-sm font-semibold text-obsidian shadow-[0_8px_28px_rgba(214,184,136,0.22)] transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(214,184,136,0.38)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10">Explore My Work</span>
              <ArrowRight
                className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-champagne/40 bg-obsidian-soft/55 px-7 py-3.5 text-sm font-medium text-ivory backdrop-blur-md transition-all duration-300 hover:border-champagne hover:bg-champagne/12 hover:text-champagne-light"
            >
              <Mail
                className="h-4 w-4 text-champagne transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Let&apos;s Connect</span>
            </motion.a>
          </motion.div>

          {/* Subtle Resume document link */}
          <motion.a
            variants={fadeUpVariants}
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Resume (opens in a new tab)"
            className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-ivory-muted transition-colors duration-200 hover:text-champagne-light"
          >
            <FileText
              className="h-4 w-4 text-champagne/85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-champagne-light"
              aria-hidden="true"
            />
            <span>Resume</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
