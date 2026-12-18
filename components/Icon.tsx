import type { CSSProperties } from "react";

const PATHS = {
  home: <><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></>,
  tick: <><path d="M5 12.5l4.5 4.5L19 7.5" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></>,
  box: <><path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="8" cy="8" r="1.5" /></>,
  store: <><path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5L5 20" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  truck: <><path d="M2 6h11v10H2zM13 9h5l4 4v3h-9z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  megaphone: <><path d="M4 10v4h3l8 5V5L7 10zM18.5 9a4 4 0 0 1 0 6" /></>,
  chart: <><path d="M4 4v16h16M8 15l4-5 3 3 4-6" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /></>,
  sliders: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
  plug: <><path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  right: <><path d="M9 6l6 6-6 6" /></>,
  updown: <><path d="M8 9l4-4 4 4M8 15l4 4 4-4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  shuffle: <><path d="M16 4h4v4M4 20L20 4M16 20h4v-4M15 15l5 5M4 4l5 5" /></>,
  out: <><path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" /></>,
  external: <><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></>,
  moon: <><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></>,
  bolt: <><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></>,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 18, style }: { name: IconName; size?: number; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", ...style }}>
      {PATHS[name]}
    </svg>
  );
}
