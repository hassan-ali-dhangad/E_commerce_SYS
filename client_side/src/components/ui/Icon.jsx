import { cn } from '@/utils/cn';

const ICON_PATHS = {
  basket: (
    <>
      <path d="m5 9 3-6m11 6-3-6M3 9h18l-2 11H5L3 9Z" />
      <path d="M9 13v3m6-3v3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  cart: (
    <>
      <path d="M2 3h3l3 12h11l3-9H6M9 20h.01M18 20h.01" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  truck: (
    <>
      <path d="M1 5h14v12H1zM15 9h4l4 5v3h-8" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
    </>
  ),
  shield: (
    <>
      <path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 3C4 1 0 17 9 20c9 3 13-8 11-17Z" />
      <path d="M5 22 17 7" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
    </>
  ),
  headphones: (
    <path d="M3 14v-3a9 9 0 0 1 18 0v3M3 12h4v8H3zM17 12h4v8h-4z" />
  ),
  close: <path d="m5 5 14 14M19 5 5 19" />,
  check: <path d="m5 12 4 4L20 5" />,
  home: <path d="m2 11 10-9 10 9M5 9v13h14V9M9 22v-8h6v8" />,
};

/**
 * Render an inline SVG icon matching the storefront's icon set.
 * @param {{ name: string, className?: string }} props
 */
export default function Icon({ name, className = '' }) {
  if (name === 'chevron-sm') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className={cn('h-3 w-3 shrink-0 transition-transform duration-150', className)}
      >
        <path
          d="m4 6 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className={cn('h-5 w-5 shrink-0', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name] || ICON_PATHS.basket}
    </svg>
  );
}
