import type { ReactNode } from "react";
import type { ProjectIcon } from "@/content/types";

export type FactIcon = "role" | "year" | "status" | "stack";
export type IconName = ProjectIcon | FactIcon;

/** One 16px grid, 1.5 stroke, currentColor. Every glyph the site uses is here. */
const glyphs = {
  // What a project is
  users: (
    <>
      <circle cx="6" cy="5.5" r="2.5" />
      <path d="M1.75 13.5c.4-2.4 2.1-3.75 4.25-3.75s3.85 1.35 4.25 3.75M10.25 3.15a2.5 2.5 0 0 1 0 4.7M11.75 9.9c1.35.45 2.2 1.6 2.5 3.6" />
    </>
  ),
  window: (
    <>
      <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.5" />
      <path d="M1.75 6h12.5M4.25 4.4h.01M6.25 4.4h.01" />
    </>
  ),
  kanban: (
    <>
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="1.5" />
      <path d="M5 4.75v6.5M8 4.75v3.5M11 4.75v5" />
    </>
  ),
  globe: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M1.75 8h12.5M8 1.75c1.7 1.75 2.6 3.85 2.6 6.25s-.9 4.5-2.6 6.25c-1.7-1.75-2.6-3.85-2.6-6.25S6.3 3.5 8 1.75z" />
    </>
  ),
  planet: (
    <>
      <circle cx="8" cy="8" r="3.5" />
      <ellipse cx="8" cy="8" rx="6.5" ry="2.25" transform="rotate(-25 8 8)" />
    </>
  ),
  cube: <path d="M8 1.75l5.5 3.1v6.3L8 14.25l-5.5-3.1v-6.3zM2.5 4.85 8 8l5.5-3.15M8 8v6.25" />,
  pickaxe: <path d="M2.75 13.25 11 5M4.75 3.25Q13.8 2.2 12.75 11.25" />,
  terminal: (
    <>
      <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.5" />
      <path d="M4.75 6.25 6.75 8l-2 1.75M8.75 10h2.5" />
    </>
  ),
  // Case-study facts
  role: (
    <>
      <circle cx="8" cy="5.25" r="2.75" />
      <path d="M2.75 14c.5-2.9 2.6-4.5 5.25-4.5s4.75 1.6 5.25 4.5" />
    </>
  ),
  year: (
    <>
      <rect x="2.25" y="3.25" width="11.5" height="10.5" rx="1.5" />
      <path d="M2.25 6.75h11.5M5.25 1.75v3M10.75 1.75v3" />
    </>
  ),
  status: <path d="M1.75 8h2.75l1.5-3.5 2.5 7 1.5-3.5h4.25" />,
  stack: <path d="M8 2.25 14 5.25 8 8.25 2 5.25zM2 8.25l6 3 6-3M2 11.25l6 3 6-3" />,
} satisfies Record<IconName, ReactNode>;

export function Icon({ name, size = 16 }: { name: IconName; size?: 14 | 16 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {glyphs[name]}
    </svg>
  );
}
