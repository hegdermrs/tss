import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
import { CTA_URL } from '../data/content';
import { cn } from '../lib/cn';

const links = [
  { href: '#framework', label: 'Framework' },
  { href: '#included', label: "What's Included" },
  { href: '#guarantee', label: 'Guarantee' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.65, 0.3, 0.95] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-gold-500/10 bg-ink/80 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <div className="container-edge flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="flex items-center gap-2.5">
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7"
            fill="none"
            aria-hidden
          >
            <path
              d="M10 8 L16 11 L22 8 L22 15 C22 20 19 23 16 25 C13 23 10 20 10 15 Z"
              stroke="url(#g)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M14 15 L16 17 L20 12"
              stroke="url(#g)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="32" y2="32">
                <stop offset="0" stopColor="#E8D5A8" />
                <stop offset="1" stopColor="#8B7244" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base text-bone">
              The Style System
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.28em] text-gold-500/80">
              by Antonio Centeno
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm text-slate-300 transition-colors hover:text-bone"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={CTA_URL} size="md">
            Get Access
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/20 text-bone md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-gold-500/10 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-edge flex flex-col gap-5 py-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-bone"
                >
                  {l.label}
                </a>
              ))}
              <Button href={CTA_URL} className="self-start">
                Get Access
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
