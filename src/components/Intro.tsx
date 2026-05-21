import { INTRO } from '../data/content';
import { GoldRule } from './ui/GoldRule';
import { Reveal } from './ui/Reveal';
import { SectionLabel } from './ui/SectionLabel';

export function Intro() {
  return (
    <section
      id="intro"
      className="relative overflow-hidden border-y border-gold-500/10 bg-navy-900/40 py-24 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent"
      />
      <div className="container-edge text-center">
        <Reveal>
          <SectionLabel className="mx-auto justify-center">
            {INTRO.label}
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-3xl text-balance font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-medium leading-[1.05] text-bone">
            <span className="gold-text">The Style System</span> Framework
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 md:text-lg">
            {INTRO.body}
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mx-auto mt-10 flex max-w-md items-center gap-4">
            <GoldRule />
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-2xl font-display text-lg italic text-gold-300 md:text-xl">
            {INTRO.proof}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
