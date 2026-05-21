import {
  AlertTriangle,
  Clock,
  EyeOff,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { PAIN_POINTS } from '../data/content';
import { Reveal } from './ui/Reveal';
import { SectionLabel } from './ui/SectionLabel';

const ICONS: Record<string, LucideIcon> = {
  EyeOff,
  Wallet,
  Users,
  Clock,
  AlertTriangle,
};

export function PainPoints() {
  return (
    <section id="problem" className="relative py-24 md:py-32">
      <div className="container-edge">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionLabel>The Problem</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-balance font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.08] text-bone">
              You&apos;re a capable, grown man — so why does getting dressed feel like a problem you still haven&apos;t solved?
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PAIN_POINTS.map((p, i) => {
            const Icon = ICONS[p.icon] ?? AlertTriangle;
            return (
              <Reveal
                key={p.title}
                delay={i * 0.06}
                className="group relative h-full"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-white/5 bg-navy-800/50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/30 hover:bg-navy-700/60">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold-line opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-gold-500/20 bg-gold-500/5 text-gold-400">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-5 text-lg font-medium leading-snug text-bone">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-gold-500/15 bg-gradient-to-br from-navy-800/60 to-navy-900/60 px-7 py-7 text-center md:px-10 md:py-9">
            <p className="text-pretty font-display text-xl italic leading-snug text-bone md:text-2xl">
              Every day you show up underdressed is another day the wrong people — bosses, women, competitors — underestimate you.
            </p>
            <p className="mt-3 text-sm text-gold-400">
              And the gap only gets harder to close the longer you leave it.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
