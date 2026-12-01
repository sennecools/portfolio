import { ImageResponse } from "next/og";

/** The favicon (src/app/icon.svg) as a PNG for iOS home screens, which do not take SVG icons. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ff4f1f" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <g fill="none" stroke="#131110" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13.4 11.6C13 9.9 11.6 9 9.9 9 7.9 9 6.6 10.3 6.6 12c0 4 6.9 3 6.9 7.6 0 2-1.6 3.4-3.6 3.4-1.8 0-3.2-1-3.6-2.7" />
            <path d="M25.6 11.6C25.1 10 23.7 9 22 9c-2.5 0-3.9 2-3.9 4.6v4.8c0 2.6 1.4 4.6 3.9 4.6 1.7 0 3.1-1 3.6-2.6" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
