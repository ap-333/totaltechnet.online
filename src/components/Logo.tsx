import Link from "next/link";
import { brand } from "@/config/brand";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <path d="M24 3.5 41.8 13.75v20.5L24 44.5 6.2 34.25v-20.5Z" fill="#0B1424" stroke="#3485FF" strokeWidth="2" strokeLinejoin="round" />
      <g transform="translate(24 24.2) scale(.74) translate(-24 -24.7)">
        <path d="M18 9.5a8.5 8.5 0 0 1 12 0M20.8 12.3a4.5 4.5 0 0 1 6.4 0" stroke="#39C6E8" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M11 20H37M24 20V37" stroke="#3485FF" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="11" cy="20" r="3.4" fill="#39C6E8" />
        <circle cx="37" cy="20" r="3.4" fill="#39C6E8" />
        <circle cx="24" cy="37" r="3.8" fill="#F5F7FB" />
      </g>
    </svg>
  );
}

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const text = variant === "dark" ? "text-ink" : "text-[#0B1424]";
  return (
    <Link href="/" aria-label={`${brand.name} — home`} className="inline-flex items-center gap-3">
      <LogoMark />
      <span className={`font-display whitespace-nowrap text-[0.85rem] sm:text-[1.02rem] font-extrabold tracking-[0.1em] leading-none ${text}`}>
        TOTAL TECH <span className="text-brand">NET</span>
      </span>
    </Link>
  );
}
