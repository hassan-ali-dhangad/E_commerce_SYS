import { cn } from '@/utils/cn';

const BADGE_VARIANTS = {
  tag: 'inline-block rounded bg-green-50 px-2 py-1 text-xs font-medium text-green-800',
  payment: 'rounded bg-white px-2 py-1 text-xs font-bold text-green-950',
  eyebrow:
    'mb-4 inline-flex rounded-full border border-green-800/20 bg-white/60 px-3 py-1.5 text-xs font-semibold tracking-wide text-green-900',
};

/**
 * Small status/tag badge component.
 * @param {{ variant?: keyof typeof BADGE_VARIANTS, className?: string, children: import('react').ReactNode }} props
 */
export default function Badge({ variant = 'tag', className = '', children }) {
  return (
    <span className={cn(BADGE_VARIANTS[variant], className)}>{children}</span>
  );
}
