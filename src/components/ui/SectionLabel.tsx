import { cn } from '../../lib/cn';

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn('section-label', className)}>{children}</span>;
}
