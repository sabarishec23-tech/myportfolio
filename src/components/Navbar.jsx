import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, RESUME_URL } from '../data/navigation.js';

const NAV_OFFSET = 72;
const NAV_HEADING_GAP = 32;

function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState(NAV_ITEMS[0].id);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const updateActiveSection = useCallback(() => {
    const scrollY = window.scrollY;

    const atBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
    if (atBottom) {
      setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
      return;
    }

    const activationLine = scrollY + NAV_OFFSET + window.innerHeight * 0.25;
    let current = NAV_ITEMS[0].id;

    for (const item of NAV_ITEMS) {
      const section = document.getElementById(item.id);
      if (!section) continue;
      if (section.offsetTop <= activationLine) {
        current = item.id;
      }
    }

    setActiveSection(current);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [updateActiveSection]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    setIsMobileOpen(false);

    const target = document.getElementById(id);
    if (!target) return;

    const headingTarget = document.getElementById(`${id}-heading`)?.parentElement;
    const scrollTarget = id === 'home' ? target : headingTarget || target;
    const targetTop = scrollTarget.getBoundingClientRect().top + window.scrollY;
    const top = Math.max(
      0,
      targetTop - (id === 'home' ? 0 : NAV_OFFSET + NAV_HEADING_GAP)
    );
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <>
      {/* Minimal Transparent Floating Top-Right Desktop Navigation */}
      <motion.nav
        aria-label="Primary navigation"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-5 right-6 z-50 hidden items-center gap-1.5 bg-transparent md:flex lg:top-6 lg:right-10 lg:gap-2.5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium tracking-wide transition-colors duration-200 lg:px-4 ${
                isActive
                  ? 'font-semibold text-obsidian'
                  : 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] hover:text-champagne-light'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 32,
                  }}
                  className="absolute inset-0 z-0 rounded-full bg-champagne shadow-[0_4px_18px_rgba(214,184,136,0.32)]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}

        {/* Persistent Outlined Resume Button */}
        <motion.a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={prefersReducedMotion ? undefined : { y: -1 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          className="group ml-1.5 inline-flex items-center gap-1.5 rounded-full border border-champagne/70 bg-obsidian/25 px-4 py-2 text-sm font-medium text-champagne-light shadow-[0_2px_14px_rgba(0,0,0,0.35)] backdrop-blur-xs transition-colors duration-200 hover:border-champagne hover:bg-champagne hover:text-obsidian lg:ml-2"
        >
          <span>Resume</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.a>
      </motion.nav>

      {/* Minimal Floating Mobile Hamburger Button */}
      <button
        type="button"
        onClick={() => setIsMobileOpen((prev) => !prev)}
        aria-expanded={isMobileOpen}
        aria-controls="mobile-nav-menu"
        aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="fixed top-4 right-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-obsidian/35 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] backdrop-blur-xs transition-colors duration-200 hover:bg-obsidian/65 md:hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isMobileOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
            />

            <motion.nav
              key="mobile-drawer"
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[4.5rem] right-4 left-4 z-50 rounded-2xl bg-obsidian-soft/92 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.id;

                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.03 * index,
                        duration: 0.2,
                        ease: 'easeOut',
                      }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`block rounded-full px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-champagne font-semibold text-obsidian'
                            : 'text-white/95 hover:bg-white/[0.06] hover:text-champagne-light'
                        }`}
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-3 pt-2">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-champagne/70 bg-transparent px-4 py-3 text-sm font-medium text-champagne-light transition-colors hover:border-champagne hover:bg-champagne hover:text-obsidian"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
