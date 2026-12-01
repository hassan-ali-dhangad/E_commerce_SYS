import { cn } from '@/utils/cn';

export const BUTTON_BASE_CLASSES =
  'min-h-11 rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-green-600 cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-200';

const VARIANTS = {
  primary: 'bg-[#14532D] text-white hover:bg-green-900',
  secondary: 'bg-green-900 text-white',
  yellow: 'bg-[#FFD814] hover:bg-yellow-400',
  softYellow: 'bg-yellow-300',
  amber: 'bg-[#FFA41C]',
  outline: 'border border-gray-300 bg-white',
  muted: 'bg-gray-100',
  plain: '',
};

/**
 * Reusable button sharing the storefront's standard sizing, focus ring, and variants.
 * @param {{
 *   variant?: keyof typeof VARIANTS,
 *   className?: string,
 *   type?: 'button'|'submit'|'reset',
 *   children: import('react').ReactNode
 * } & React.ButtonHTMLAttributes<HTMLButtonElement>} props
 */
export default function Button({
  variant = 'plain',
  className = '',
  type = 'button',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={cn(BUTTON_BASE_CLASSES, VARIANTS[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
