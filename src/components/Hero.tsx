import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { HERO, HERO_BULLETS, CTA_URL } from '../data/content';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden bg-navy-radial pt-28 md:pt-32"
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl"
      />
      {/* Top gold sweep on load */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-16 -z-10 h-px overflow-hidden"
      >
        <div className="h-px w-1/3 animate-gold-sweep bg-gradient-to-r from-transparent via-gold-400/80 to-transparent" />
      </div>

      <div className="container-edge relative grid grid-cols-1 items-center gap-12 pb-24 md:pb-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Copy */}
        <div className="relative z-10">
          <Reveal>
            <span className="section-label">{HERO.eyebrow}</span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-2xl text-balance font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.02] tracking-tightest text-bone">
              Stop being the man{' '}
              <span className="relative inline-block">
                <span className="gold-text italic">women and bosses</span>
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-full"
                >
                  <motion.path
                    d="M2 8 Q 80 2, 150 6 T 298 5"
                    stroke="url(#hg)"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.9, duration: 1.2, ease: 'easeOut' }}
                  />
                  <defs>
                    <linearGradient id="hg" x1="0" x2="1">
                      <stop offset="0" stopColor="#E8D5A8" />
                      <stop offset="1" stopColor="#8B7244" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{' '}
              overlook.
            </h1>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-slate-300 md:text-lg">
              {HERO.sub}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <ul className="mt-8 space-y-3.5">
              {HERO_BULLETS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full border border-gold-500/40 bg-gold-500/10">
                    <Check size={12} className="text-gold-400" strokeWidth={2.5} />
                  </span>
                  <span className="text-[15px] leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                href={CTA_URL}
                size="lg"
                icon={<ArrowRight size={16} />}
              >
                {HERO.ctaPrimary}
              </Button>
              <Button href="#framework" variant="ghost" size="lg">
                {HERO.ctaSecondary}
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-2.5 text-xs text-slate-400">
              <ShieldCheck size={14} className="text-gold-500" />
              <span>30-day money-back guarantee · One-time payment</span>
            </div>
          </Reveal>
        </div>

        {/* Image */}
        <Reveal delay={0.2} y={40} className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
            {/* Gold frame */}
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[2rem] border border-gold-500/30"
            />
            <div
              aria-hidden
              className="absolute -inset-6 -z-20 rounded-[2.5rem] bg-gradient-to-br from-gold-500/15 via-transparent to-transparent blur-2xl"
            />

            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-navy-700 shadow-card">
              <motion.img
                src={HERO.image}
                alt={HERO.imageAlt}
                loading="eager"
                style={{ y: imgY, scale: imgScale }}
                className="h-full w-full object-cover object-center"
              />
              {/* Bottom fade */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              {/* Corner ornaments */}
              <Corner className="left-3 top-3" />
              <Corner className="right-3 top-3" flip="x" />
              <Corner className="bottom-3 left-3" flip="y" />
              <Corner className="bottom-3 right-3" flip="xy" />
            </div>

            {/* Floating proof badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -left-3 bottom-6 hidden rounded-2xl border border-gold-500/20 bg-navy-700/80 px-5 py-4 backdrop-blur-md md:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&w=80&h=80&q=80',
                    'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=facearea&w=80&h=80&q=80',
                    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&w=80&h=80&q=80',
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="h-8 w-8 rounded-full border-2 border-navy-700 object-cover"
                      loading="lazy"
                    />
                  ))}
                </div>
                <div className="leading-tight">
                  <div className="font-display text-base text-bone">55,000+ men</div>
                  <div className="text-[11px] uppercase tracking-widest text-gold-500">
                    trust the system
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Corner({
  className,
  flip,
}: {
  className?: string;
  flip?: 'x' | 'y' | 'xy';
}) {
  const transform =
    flip === 'x'
      ? 'scaleX(-1)'
      : flip === 'y'
      ? 'scaleY(-1)'
      : flip === 'xy'
      ? 'scale(-1,-1)'
      : undefined;
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      style={{ transform }}
      className={`absolute text-gold-400/80 ${className ?? ''}`}
      aria-hidden
    >
      <path
        d="M2 12 L2 2 L12 2"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
