import { STATS } from '../data/content';
import { Counter } from './ui/Counter';
import { Reveal } from './ui/Reveal';

export function Stats() {
  return (
    <section className="relative py-20 md:py-24">
      <div className="container-edge">
        <Reveal>
          <p className="text-center text-xs uppercase tracking-[0.28em] text-gold-500">
            55,000+ men can&apos;t be wrong
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-y-10 md:grid-cols-5 md:gap-x-6">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="relative text-center"
            >
              <div className="relative">
                <span className="block font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-none text-bone">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals}
                  />
                </span>
                <span
                  aria-hidden
                  className="mx-auto mt-3 block h-px w-10 bg-gold-500/60"
                />
              </div>
              <p className="mx-auto mt-3 max-w-[180px] text-xs leading-relaxed text-slate-400 md:text-[13px]">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
