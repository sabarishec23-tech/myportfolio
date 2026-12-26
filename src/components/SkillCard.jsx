import { useCallback } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function SkillCard({ category, spanFull = false }) {
  const prefersReducedMotion = useReducedMotion();
  const CategoryIcon = category.icon;

  const mouseX = useMotionValue(-320);
  const mouseY = useMotionValue(-320);

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(214, 184, 136, 0.12), transparent 72%)`;
  const borderGlowBg = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, rgba(230, 204, 162, 0.48), transparent 70%)`;

  const handleMouseMove = useCallback(
    (event) => {
      if (prefersReducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    },
    [mouseX, mouseY, prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(-320);
    mouseY.set(-320);
  }, [mouseX, mouseY]);

  return (
    <motion.article
      variants={cardVariants}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian-soft/70 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-colors duration-300 hover:border-champagne/35 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_32px_rgba(214,184,136,0.08)] sm:p-6 ${
        spanFull ? 'md:col-span-2' : ''
      }`}
    >
      {/* Mouse-follow interior champagne spotlight */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          />
          {/* Subtle golden border sheen following cursor */}
          <motion.div
            aria-hidden="true"
            style={{
              background: borderGlowBg,
              WebkitMask:
                'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              padding: '1px',
            }}
            className="pointer-events-none absolute inset-0 z-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          />
        </>
      )}

      {/* Category Header */}
      <div className="relative z-10 mb-5 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
              category.tier === 'complementary'
                ? 'border-white/12 bg-white/[0.04] text-ivory-muted group-hover/card:border-champagne/35 group-hover/card:text-champagne-light'
                : 'border-champagne/30 bg-champagne/10 text-champagne group-hover/card:border-champagne/55 group-hover/card:bg-champagne/15 group-hover/card:text-champagne-light'
            }`}
          >
            <CategoryIcon className="h-5 w-5" aria-hidden="true" />
          </span>

          <h3 className="text-base font-semibold tracking-wide text-ivory transition-colors duration-300 group-hover/card:text-champagne-light sm:text-lg">
            {category.title}
          </h3>
        </div>

        {category.badge && (
          <span className="shrink-0 rounded-full border border-champagne/25 bg-champagne/[0.07] px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-champagne/90 uppercase">
            {category.badge}
          </span>
        )}
      </div>

      {/* Tools Grid */}
      <ul
        className={`relative z-10 grid gap-2.5 ${
          spanFull
            ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6'
            : 'grid-cols-1 min-[460px]:grid-cols-2'
        }`}
      >
        {category.skills.map((skill) => {
          const ToolIcon = skill.icon;

          return (
            <li
              key={skill.name}
              className="group/tool flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.06] bg-obsidian/55 px-3 py-2.5 transition-all duration-200 hover:border-champagne/30 hover:bg-obsidian-elevated/90"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] transition-transform duration-200 ease-out group-hover/tool:scale-110 group-hover/tool:-translate-y-0.5"
                style={{
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)',
                }}
              >
                <ToolIcon
                  className={
                    skill.brand
                      ? 'h-[1.15rem] w-[1.15rem]'
                      : 'h-4 w-4 text-champagne/90 transition-colors duration-200 group-hover/tool:text-champagne-light'
                  }
                  aria-hidden="true"
                />
              </span>

              <span className="min-w-0 text-xs font-medium leading-snug text-ivory-muted transition-colors duration-200 group-hover/tool:text-ivory sm:text-[13px]">
                {skill.name}
              </span>
            </li>
          );
        })}
      </ul>
    </motion.article>
  );
}

export default SkillCard;
