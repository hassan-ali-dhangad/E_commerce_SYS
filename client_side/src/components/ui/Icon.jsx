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
  heart: <path d="m12 21-9-9a5.5 5.5 0 0 1 9-6 5.5 5.5 0 0 1 9 6l-9 9Z" />,
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  list: <path d="M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01" />,
  sliders: (
    <>
      <path d="M3 6h4m4 0h10M3 18h10m4 0h4" />
      <circle cx="9" cy="6" r="2" />
      <circle cx="15" cy="18" r="2" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M16 8V3H3v13h5" />
    </>
  ),
  thumb: <path d="M7 10h-4v11h4m0-11 5-8c3 0 3 3 1 7h7l1 3-3 9H7V10Z" />,
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="m3 17 5-5 4 4 4-6 5 7" />
    </>
  ),
  send: (
    <>
      <path d="m3 3 19 9-19 9 4-9-4-9ZM7 12h15" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </>
  ),
  newchat: (
    <>
      <path d="M20 11v9H4V4h9M16 3l5 5M10 14l2-5 7-7 5 5-7 7-7 2Z" />
    </>
  ),
  panelpin: (
    <>
      <path d="m10 3 9 9M12 5l-5 5-3 1 9 9 1-3 5-5M10 15l-7 7" />
    </>
  ),
  shirt: (
    <path d="m8 3-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4a4 4 0 0 1-8 0Z" />
  ),
  device: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M10 18h4" />
    </>
  ),
  chair: (
    <>
      <path d="M5 12V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6M3 12h18v6H3zM5 18v4m14-4v4" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6ZM20 2v4m-2-2h4" />
    </>
  ),
  baby: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 11h.01M15 11h.01M8 16q4 3 8 0M12 3q5 5 0 5" />
    </>
  ),
  sports: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m6 5 13 13M5 18 18 5M3 11q7 0 10 10M11 3q0 7 10 10" />
    </>
  ),
  cleaning: (
    <>
      <path d="M9 3h8v4H9zM10 7v4l-5 5v6h14V11h-5V7M7 16h12" />
    </>
  ),
  tag: (
    <>
      <path d="M3 3h9l9 9-9 9-9-9V3Z" />
      <circle cx="8" cy="8" r="1" />
    </>
  ),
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
    <>
      <path d="M3 14v-3a9 9 0 0 1 18 0v3M3 12h4v8H3zM17 12h4v8h-4z" />
    </>
  ),
  close: <path d="m5 5 14 14M19 5 5 19" />,
  check: <path d="m5 12 4 4L20 5" />,
  home: (
    <>
      <path d="m2 11 10-9 10 9M5 9v13h14V9M9 22v-8h6v8" />
    </>
  ),
};

export default function Icon({ name, className = '' }) {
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
