import Link from "next/link";
import { Info } from "lucide-react";
import { brand } from "@/config/brand";

export function Disclosure({ variant = "full", className = "" }: { variant?: "short" | "full" | "support"; className?: string }) {
  const text = variant === "short" ? brand.disclosureShort : variant === "support" ? brand.supportDisclosure : brand.disclosureFull;
  return (
    <aside aria-label="Business disclosure" className={`flex gap-3 rounded-xl border border-line bg-bg2/70 p-4 text-sm leading-relaxed text-mute ${className}`}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
      <p>
        {text}{" "}
        {variant !== "short" && (
          <Link href="/independent-business-disclosure/" className="whitespace-nowrap text-brand-hi underline underline-offset-2">
            Read the full disclosure
          </Link>
        )}
      </p>
    </aside>
  );
}
