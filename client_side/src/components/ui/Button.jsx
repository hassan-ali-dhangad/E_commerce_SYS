import { cn } from '@/utils/cn';

export const BASE_BUTTON_CLASS =
  'min-h-11 rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-green-600 cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-200';

export default function Button({
  children,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(BASE_BUTTON_CLASS, className)}
      {...props}
    >
      {children}
    </button>
  );
}
