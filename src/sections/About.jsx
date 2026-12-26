import { motion, useReducedMotion } from 'framer-motion';
import { Layers, Palette, TrendingUp } from 'lucide-react';
import portraitImage from '../assets/Professional Portrait with Lapel Emblem.png';

const SPECIALIZATIONS = [
  {
    title: 'UI/UX Design',
    icon: Layers,
  },
  {
    title: 'Graphic Design',
    icon: Palette,
  },
  {
    title: 'Digital Marketing',
    icon: TrendingUp,
  },
];

const contentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex flex-col justify-center overflow-hidden py-12 lg:min-h-[calc(100svh-72px)]"
    >
      {/* Subtle warm ambient gold glows matching Home palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(214,184,136,0.11)_0%,rgba(217,145,58,0.04)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(217,145,58,0.08)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Professional Portrait */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-start"
        >
          <div className="group relative w-full max-w-[330px] sm:max-w-[370px] lg:max-w-[400px]">
            {/* Warm ambient glow halo behind portrait frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(214,184,136,0.16)_0%,rgba(217,145,58,0.06)_50%,transparent_75%)] opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Offset champagne hairline accent frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-champagne/25 transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-4 sm:translate-x-4 sm:translate-y-4"
            />

            {/* Main portrait card */}
            <div className="relative overflow-hidden rounded-2xl border border-champagne/35 bg-obsidian-elevated p-1.5 shadow-[0_24px_64px_rgba(0,0,0,0.65),0_0_40px_rgba(214,184,136,0.08)]">
              <div className="relative aspect-[1110/1417] w-full overflow-hidden rounded-xl bg-obsidian-soft">
                <img
                  src={portraitImage}
                  alt="Professional portrait of Sabarish R"
                  width={1110}
                  height={1417}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] brightness-[0.94] contrast-[1.03]"
                />

                {/* Subtle warm obsidian vignette harmonizing bright studio backdrop with dark theme */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_42%,transparent_52%,rgba(10,10,12,0.28)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/55 via-obsidian/15 to-transparent"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: About Me Content */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start lg:col-span-7"
        >
          <motion.p
            variants={fadeUpVariants}
            className="inline-flex items-center gap-3 text-sm font-medium tracking-[0.2em] text-champagne uppercase"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-amber-500/80 to-champagne-light"
            />
            About Me
          </motion.p>

          <motion.h2
            id="about-heading"
            variants={fadeUpVariants}
            className="mt-4 text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            Creativity Meets{' '}
            <span className="bg-gradient-to-r from-champagne via-[#ebd3aa] to-champagne-light bg-clip-text text-transparent">
              Strategy.
            </span>
          </motion.h2>

          <motion.div
            variants={fadeUpVariants}
            className="mt-8 space-y-4 text-sm leading-relaxed text-ivory-muted sm:text-base sm:leading-7"
          >
            <p>
              I&apos;m Sabarish, a creative designer passionate about creating
              intuitive digital experiences, engaging visual designs, and
              effective marketing strategies.
            </p>
            <p>
              I enjoy combining creativity, technology, and strategic thinking
              to transform ideas into meaningful digital experiences.
            </p>
          </motion.div>

          {/* Subtle champagne divider */}
          <motion.div
            variants={fadeUpVariants}
            aria-hidden="true"
            className="my-8 h-px w-full bg-gradient-to-r from-champagne/30 via-white/[0.08] to-transparent"
          />

          {/* Specializations */}
          <motion.div variants={fadeUpVariants} className="w-full">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-ivory-dim uppercase">
              Specializations
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {SPECIALIZATIONS.map(({ title, icon: Icon }) => (
                <motion.div
                  key={title}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-obsidian-soft/70 px-4 py-4 backdrop-blur-md transition-colors duration-300 hover:border-champagne/40 hover:bg-obsidian-elevated/90 hover:shadow-[0_12px_30px_rgba(0,0,0,0.45),0_0_24px_rgba(214,184,136,0.08)] sm:flex-col sm:items-start sm:gap-3 sm:p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-champagne/25 bg-champagne/10 text-champagne transition-all duration-300 group-hover:scale-105 group-hover:border-champagne/50 group-hover:bg-champagne/15 group-hover:text-champagne-light">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-wide text-ivory transition-colors duration-300 group-hover:text-champagne-light">
                    {title}
                  </h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
