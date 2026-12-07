"use client";
import { Phone } from "lucide-react";
import { contact } from "@/config/contact";
import { trackEvent } from "@/lib/tracking";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[#0b1220]/95 backdrop-blur md:hidden pb-[env(safe-area-inset-bottom)]">
      <a
        href={contact.phoneHref}
        onClick={() => trackEvent("phone_call_click", { location: "mobile_call_bar" })}
        className="flex items-center justify-between gap-3 px-4 py-2.5"
      >
        <span className="leading-tight">
          <span className="block text-[0.8rem] font-semibold text-ink">Need Internet Assistance?</span>
          <span className="block text-[0.72rem] text-mute">{contact.phoneDisplay}</span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 text-sm font-extrabold tracking-wide text-white">
          <Phone className="h-4 w-4" aria-hidden="true" /> CALL NOW
        </span>
      </a>
    </div>
  );
}
