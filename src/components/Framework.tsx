import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FRAMEWORK } from '../data/content';
import { Reveal } from './ui/Reveal';
import { SectionLabel } from './ui/SectionLabel';

export function Framework() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll<HTMLElement>('[data-step]');
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.step);
            setActive(idx);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="framework" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container-edge">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionLabel>The Framework</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-balance font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] text-bone">
              Five steps from{' '}
              <span className="gold-text italic">invisible</span> to{' '}
              <span className="italic">impossible to ignore.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-400">
              A structured progression that builds your wardrobe, grooming, and presence into one cohesive image.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Steps column */}
          <div className="relative">
            {/* vertical rail */}
            <div
              aria-hidden
              className="absolute left-[22px] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold-500/15 to-transparent md:block"
            />

            <ol className="space-y-16 md:space-y-24">
              {FRAMEWORK.map((step, i) => (
                <li
                  key={step.n}
                  data-step={i}
                  className="relative scroll-mt-32"
                >
                  <div className="flex items-start gap-6">
                    <div className="relative flex-none">
                      <div
                        className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-500 ${
                          active === i
                            ? 'border-gold-500 bg-gold-500/15 text-gold-300'
                            : 'border-gold-500/20 text-gold-500/60'
                        }`}
                      >
                        <span className="font-display text-sm">{step.n}</span>
                      </div>
                      {active === i && (
                        <motion.div
                          layoutId="step-glow"
                          className="absolute inset-0 -z-10 rounded-full bg-gold-500/30 blur-xl"
                          transition={{ duration: 0.6 }}
                        />
                      )}
                    </div>
                    <div className="pt-1.5">
                      <h3
                        className={`font-display text-2xl font-medium leading-snug transition-colors duration-500 md:text-3xl ${
                          active === i ? 'text-bone' : 'text-slate-300'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`mt-4 max-w-xl text-[15px] leading-relaxed transition-colors duration-500 md:text-base ${
                          active === i ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {step.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Sticky image column */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-gold-500/15 bg-navy-700 shadow-card">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={FRAMEWORK[active].image}
                    src={FRAMEWORK[active].image}
                    alt={FRAMEWORK[active].title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.7, ease: [0.2, 0.65, 0.3, 0.95] }}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={FRAMEWORK[active].n}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                    >
                      <span className="text-[11px] uppercase tracking-[0.28em] text-gold-500">
                        Step {FRAMEWORK[active].n}
                      </span>
                      <h4 className="mt-2 font-display text-2xl text-bone">
                        {FRAMEWORK[active].title}
                      </h4>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Progress dots */}
              <div className="mt-6 flex justify-center gap-2">
                {FRAMEWORK.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      active === i ? 'w-8 bg-gold-500' : 'w-3 bg-gold-500/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
