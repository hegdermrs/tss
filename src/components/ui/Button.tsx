import { useRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'ghost';
  size?: 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  icon,
  href,
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduce || variant !== 'primary') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
  }

  const base =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium transition-[transform,box-shadow,color,background] duration-300 will-change-transform';

  const sizes = {
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  } as const;

  const variants = {
    primary: cn(
      'bg-gold-gradient text-ink shadow-gold',
      'hover:shadow-[0_0_0_1px_rgba(201,169,110,0.4),0_30px_80px_-20px_rgba(201,169,110,0.5)]',
    ),
    ghost: cn(
      'border border-gold-500/30 text-bone hover:border-gold-500/70 hover:text-gold-300',
    ),
  } as const;

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(base, sizes[size], variants[variant], className)}
      whileTap={{ scale: 0.98 }}
      {...(rest as object)}
    >
      {variant === 'primary' && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && (
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">
            {icon}
          </span>
        )}
      </span>
    </motion.a>
  );
}
