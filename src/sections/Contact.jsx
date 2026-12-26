import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/contact.js';

export function LinkedInIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export function GitHubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

const CONTACT_CARDS = [
  {
    id: 'email',
    title: 'Email',
    value: CONTACT_INFO.email,
    href: CONTACT_INFO.emailHref,
    icon: Mail,
    external: false,
    copyable: true,
  },
  {
    id: 'phone',
    title: 'Phone',
    value: CONTACT_INFO.phone,
    href: CONTACT_INFO.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    value: CONTACT_INFO.linkedinLabel,
    href: CONTACT_INFO.linkedinUrl,
    icon: LinkedInIcon,
    external: true,
  },
  {
    id: 'github',
    title: 'GitHub',
    value: CONTACT_INFO.githubLabel,
    href: CONTACT_INFO.githubUrl,
    icon: GitHubIcon,
    external: true,
  },
];

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async (event) => {
    event.preventDefault();
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_INFO.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex flex-col justify-center overflow-hidden py-12 lg:min-h-[calc(100svh-72px)]"
    >
      {/* Subtle warm ambient gold glows matching rest of site */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,184,136,0.09)_0%,rgba(217,145,58,0.03)_48%,transparent_75%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(217,145,58,0.07)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 sm:px-8">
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
            Contact
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-champagne-light"
            />
          </p>

          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            Let&apos;s Create Something{' '}
            <span className="bg-gradient-to-r from-champagne via-[#ebd3aa] to-champagne-light bg-clip-text text-transparent">
              Great.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-ivory-muted sm:text-base sm:leading-7">
            I&apos;m open to creative opportunities, collaborations, and exciting
            projects in UI/UX design, graphic design, digital marketing and web
            development.
          </p>
        </motion.div>

        {/* Four Interactive Contact Cards */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
        >
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon;
            const sharedClassName =
              'group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian/70 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-300 hover:border-champagne/45 hover:bg-obsidian-elevated/90 hover:shadow-[0_24px_56px_rgba(0,0,0,0.55),0_0_32px_rgba(214,184,136,0.1)] sm:p-6';

            if (card.copyable) {
              return (
                <motion.div
                  key={card.id}
                  variants={cardVariants}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className={sharedClassName}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <a
                    href={card.href}
                    className="flex min-w-0 flex-1 items-center gap-3.5 rounded-xl focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian focus-visible:outline-none sm:gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne transition-all duration-300 group-hover:scale-105 group-hover:border-champagne/55 group-hover:bg-champagne/15 group-hover:text-champagne-light">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium tracking-[0.16em] text-ivory-dim uppercase">
                        {card.title}
                      </p>
                      <p className="mt-1 break-all text-sm font-medium text-ivory transition-colors duration-200 group-hover:text-champagne-light sm:break-normal sm:text-[15px]">
                        {card.value}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copied ? 'Email copied to clipboard' : 'Copy email address'
                    }
                    title={copied ? 'Copied!' : 'Copy email'}
                    className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all duration-200 ${
                      copied
                        ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                        : 'border-white/10 bg-white/[0.04] text-ivory-muted hover:border-champagne/45 hover:bg-champagne/12 hover:text-champagne-light'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden min-[420px]:inline">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden min-[420px]:inline">Copy</span>
                      </>
                    )}
                  </button>
                </motion.div>
              );
            }

            return (
              <motion.a
                key={card.id}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                variants={cardVariants}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className={sharedClassName}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne transition-all duration-300 group-hover:scale-105 group-hover:border-champagne/55 group-hover:bg-champagne/15 group-hover:text-champagne-light">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium tracking-[0.16em] text-ivory-dim uppercase">
                    {card.title}
                  </p>
                  <p className="mt-1 break-all text-sm font-medium text-ivory transition-colors duration-200 group-hover:text-champagne-light sm:break-normal sm:text-[15px]">
                    {card.value}
                  </p>
                </div>

                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ivory-dim transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-champagne-light"
                  aria-hidden="true"
                />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
