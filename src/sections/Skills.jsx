import { motion, useReducedMotion } from 'framer-motion';
import SkillCard from '../components/SkillCard.jsx';
import { SKILL_CATEGORIES } from '../data/skills.js';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden py-12"
    >
      {/* Subtle warm ambient gold lighting matching Home & About */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,184,136,0.08)_0%,rgba(217,145,58,0.03)_45%,transparent_75%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(217,145,58,0.06)_0%,transparent_70%)] blur-3xl"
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
            Skills
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-champagne-light"
            />
          </p>

          <h2
            id="skills-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-5xl"
          >
            My Creative{' '}
            <span className="bg-gradient-to-r from-champagne via-[#ebd3aa] to-champagne-light bg-clip-text text-transparent">
              Toolkit
            </span>
          </h2>
        </motion.div>

        {/* Balanced Responsive Card Grid: 2x2 Creative Core + Spanning Full Stack */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
        >
          {SKILL_CATEGORIES.map((category) => (
            <SkillCard
              key={category.id}
              category={category}
              spanFull={category.tier === 'complementary'}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
