import {
  BookOpen,
  ClipboardCheck,
  Compass,
  ListChecks,
  Mail,
  Moon,
  Scissors,
  ShieldCheck,
  User,
  type LucideIcon,
} from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { INCLUDED, PRICING, CTA_URL } from '../data/content';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { SectionLabel } from './ui/SectionLabel';

const ICONS: Record<string, LucideIcon> = {
  BookOpen,
  ClipboardCheck,
  Mail,
  ListChecks,
  Compass,
  User,
  Scissors,
  Moon,
};

export function Included() {
  return (
    <section id="included" className="relative py-24 md:py-32">
      <div className="container-edge">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionLabel>What&apos;s Inside</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-balance font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] text-bone">
              Everything you need to dress better, get noticed, and feel like{' '}
              <span className="gold-text italic">a different man</span> — in 27 days.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
          {INCLUDED.map((item, i) => {
            const Icon = ICONS[item.icon] ?? BookOpen;
            // First card is featured/wide on lg screens
            const span =
              i === 0
                ? 'md:col-span-6 lg:col-span-3 lg:row-span-2'
                : 'md:col-span-3 lg:col-span-3';

            return (
              <Reveal
                key={item.title}
                delay={i * 0.04}
                className={span}
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-navy-800/50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/30 hover:bg-navy-700/60 ${
                    i === 0 ? 'lg:p-10' : ''
                  }`}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold-line opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`grid place-items-center rounded-xl border border-gold-500/20 bg-gold-500/5 text-gold-400 ${
                        i === 0 ? 'h-14 w-14' : 'h-11 w-11'
                      }`}
                    >
                      <Icon
                        size={i === 0 ? 24 : 20}
                        strokeWidth={1.6}
                      />
                    </div>
                    {item.tag && (
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
                          item.tag === 'Core'
                            ? 'bg-gold-500/15 text-gold-300'
                            : 'border border-gold-500/20 text-gold-500/80'
                        }`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-6 font-display font-medium leading-snug text-bone ${
                      i === 0 ? 'text-2xl md:text-3xl' : 'text-lg'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-gold-500/80">
                    {item.sub}
                  </p>
                  <p
                    className={`mt-4 flex-1 leading-relaxed text-slate-400 ${
                      i === 0 ? 'text-base' : 'text-[14px]'
                    }`}
                  >
                    {item.body}
                  </p>

                  <div className="mt-6 flex items-end justify-between">
                    <span className="text-[11px] uppercase tracking-[0.24em] text-slate-400">
                      Value
                    </span>
                    <span
                      className={`font-display ${
                        i === 0 ? 'text-2xl' : 'text-xl'
                      } text-gold-300`}
                    >
                      {item.value}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Pricing block */}
        <Reveal delay={0.15}>
          <div className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-3xl border border-gold-500/25 bg-gradient-to-b from-navy-700/60 to-navy-900/80 shadow-gold">
            <div className="relative px-8 py-10 text-center md:px-12 md:py-14">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-20 -top-32 h-64 bg-gold-500/10 blur-3xl"
              />
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold-500">
                Limited-time offer
              </p>
              <div className="mt-4 flex items-baseline justify-center gap-4">
                <span className="font-display text-xl text-slate-400 line-through">
                  {PRICING.totalValue}
                </span>
                <span className="font-display text-[clamp(3rem,6vw,5rem)] leading-none text-bone">
                  {PRICING.price}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400">{PRICING.note}</p>

              <div className="mt-8">
                <Button
                  href={CTA_URL}
                  size="lg"
                  icon={<ArrowRight size={16} />}
                >
                  Get Instant Access
                </Button>
              </div>

              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13px] text-slate-300">
                {PRICING.details.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-gold-500" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
