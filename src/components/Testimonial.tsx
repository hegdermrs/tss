import { Quote } from 'lucide-react';
import { TESTIMONIAL } from '../data/content';
import { Reveal } from './ui/Reveal';
import { SectionLabel } from './ui/SectionLabel';

export function Testimonial() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-edge">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionLabel className="mx-auto justify-center">
              From the men inside
            </SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mt-10">
              <Quote
                size={42}
                className="mx-auto mb-6 text-gold-500/40"
                strokeWidth={1.2}
              />
              <blockquote className="font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium italic leading-[1.4] text-bone">
                &ldquo;{TESTIMONIAL.quote}&rdquo;
              </blockquote>
              <div className="mx-auto mt-10 h-px w-16 bg-gold-500/60" />
              <p className="mt-6 font-display text-base text-gold-300">
                {TESTIMONIAL.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">
                {TESTIMONIAL.role}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
