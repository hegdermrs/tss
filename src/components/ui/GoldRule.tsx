import { cn } from '../../lib/cn';

export function GoldRule({ className }: { className?: string }) {
  return <div aria-hidden className={cn('hairline', className)} />;
}
