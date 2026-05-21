import { GUARANTEE } from '../data/content';
import { Reveal } from './ui/Reveal';

export function Guarantee() {
  return (
    <section
      id="guarantee"
      className="relative overflow-hidden border-y border-gold-500/10 bg-navy-900/40 py-24 md:py-28"
    >
      <div className="container-edge">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-[auto_1fr] md:gap-16">
          <Reveal>
            <Seal />
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <span className="section-label">Our promise to you</span>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.1] text-bone">
                {GUARANTEE.title}
              </h2>
              <p className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-slate-300 md:text-base">
                {GUARANTEE.body}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Seal() {
  return (
    <div className="relative mx-auto h-44 w-44 md:h-52 md:w-52">
      <div className="absolute inset-0 animate-pulse-soft rounded-full bg-gold-500/15 blur-2xl" />
      <svg viewBox="0 0 200 200" className="relative h-full w-full">
        <defs>
          <linearGradient id="sealGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F2E4C2" />
            <stop offset="0.5" stopColor="#C9A96E" />
            <stop offset="1" stopColor="#8B7244" />
          </linearGradient>
          <path
            id="circlePath"
            d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
        </defs>
        {/* outer ring */}
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="url(#sealGrad)"
          strokeWidth="1"
          strokeDasharray="2 4"
          opacity="0.5"
        />
        <circle
          cx="100"
          cy="100"
          r="82"
          fill="none"
          stroke="url(#sealGrad)"
          strokeWidth="1.2"
        />
        <circle
          cx="100"
          cy="100"
          r="64"
          fill="none"
          stroke="url(#sealGrad)"
          strokeWidth="0.8"
          opacity="0.6"
        />
        {/* text on path */}
        <text fill="#C9A96E" fontSize="9" letterSpacing="4" fontFamily="Inter">
          <textPath href="#circlePath" startOffset="0">
            · 30 DAY MONEY BACK GUARANTEE · 30 DAY MONEY BACK GUARANTEE
          </textPath>
        </text>
        {/* center mark */}
        <g transform="translate(100 100)">
          <path
            d="M -22 0 L -8 14 L 22 -16"
            fill="none"
            stroke="url(#sealGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
