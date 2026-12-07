import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0B1424", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="150" height="150" viewBox="0 0 48 48" fill="none">
          <path d="M24 3.5 41.8 13.75v20.5L24 44.5 6.2 34.25v-20.5Z" fill="#0B1424" stroke="#3485FF" strokeWidth="2.2" strokeLinejoin="round" />
          <g transform="translate(24 24.2) scale(.74) translate(-24 -24.7)">
            <path d="M18 9.5a8.5 8.5 0 0 1 12 0M20.8 12.3a4.5 4.5 0 0 1 6.4 0" stroke="#39C6E8" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M11 20H37M24 20V37" stroke="#3485FF" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="11" cy="20" r="3.4" fill="#39C6E8" /><circle cx="37" cy="20" r="3.4" fill="#39C6E8" /><circle cx="24" cy="37" r="3.8" fill="#F5F7FB" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
