import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/contact.js';
import { GitHubIcon, LinkedInIcon } from '../sections/Contact.jsx';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: CONTACT_INFO.linkedinUrl,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'GitHub',
    href: CONTACT_INFO.githubUrl,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: 'Email',
    href: CONTACT_INFO.emailHref,
    icon: Mail,
    external: false,
  },
];

function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', '#home');
  };

  return (
    <footer className="relative text-ivory">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-start md:text-left">
          {/* Brand & Roles */}
          <div className="flex flex-col items-center md:items-start">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleBackToTop();
              }}
              aria-label="Sabarish R — Back to top"
              className="group inline-flex items-baseline text-2xl font-bold tracking-tight text-ivory transition-colors hover:text-white"
            >
              <span>SR</span>
              <span className="text-champagne transition-transform duration-300 group-hover:scale-125">
                .
              </span>
            </a>

            <p className="mt-2 text-sm font-semibold tracking-wide text-ivory">
              {CONTACT_INFO.name}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted sm:text-sm">
              {CONTACT_INFO.roleLine}
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
              <motion.a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={label}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-obsidian-soft/75 text-ivory-muted transition-colors duration-200 hover:border-champagne/45 hover:bg-champagne/10 hover:text-champagne-light"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            ))}

            <motion.button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              className="group ml-1 inline-flex items-center gap-1.5 rounded-full border border-champagne/35 bg-champagne/10 px-4 py-2 text-xs font-medium text-champagne-light transition-colors duration-200 hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Back to Top</span>
            </motion.button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="border-t border-white/[0.06] pt-6 text-center text-xs text-ivory-dim md:text-left">
          <p>
            &copy; {currentYear} {CONTACT_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
