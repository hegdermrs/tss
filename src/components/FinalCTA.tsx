import { ArrowRight } from 'lucide-react';
import { FINAL, CTA_URL } from '../data/content';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { SectionLabel } from './ui/SectionLabel';

export function FinalCTA() {
  return (
    <section
      id="purchase"
      className="relative overflow-hidden py-28 md:py-36"
    >
      {/* Atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      </div>

      <div className="container-edge text-center">
        <Reveal>
          <SectionLabel className="mx-auto justify-center">
            {FINAL.label}
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-4xl text-balance font-display text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[1.05] text-bone">
            Dress better. Get noticed.{' '}
            <span className="gold-text italic">Feel confident</span> — in 27 days.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 md:text-lg">
            {FINAL.body}
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-12 flex flex-col items-center gap-5">
            <Button
              href={CTA_URL}
              size="lg"
              icon={<ArrowRight size={18} />}
              className="px-10 py-5 text-base"
            >
              {FINAL.cta}
            </Button>
            <p className="max-w-md text-xs text-slate-400">
              Not sure yet? You&apos;re covered by a full 30-day money-back guarantee. If you don&apos;t see a real difference in how you look and how people treat you, you pay nothing.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
