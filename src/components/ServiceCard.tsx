import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "./ServiceIcon";
import { PhoneCTA } from "./PhoneCTA";

export function ServiceCard({
  icon, title, description, href,
}: { icon: string; title: string; description: string; href: string }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-card p-6 shadow-soft transition-colors hover:border-brand/60">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-bg text-cyan transition-colors group-hover:text-brand-hi">
        <ServiceIcon name={icon} />
      </div>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-mute">{description}</p>
      <Link href={href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-hi hover:text-white">
        Learn More <span className="sr-only">about {title}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <PhoneCTA variant="ghost" label="Call for Assistance" showNumber={false} location={`service_card_${icon}`} className="mt-4 w-full" />
    </article>
  );
}
