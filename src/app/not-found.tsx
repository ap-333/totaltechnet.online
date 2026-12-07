import Link from "next/link";
import { PhoneCTA } from "@/components/PhoneCTA";

export const metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan">404</p>
      <h1 className="mt-3 text-4xl font-extrabold">We couldn&rsquo;t find that page</h1>
      <p className="mx-auto mt-4 max-w-md text-mute">The page may have moved. Head back home, or call us and we will help directly.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-lg border border-line px-5 py-3 text-sm font-semibold hover:border-brand">Back to Home</Link>
        <PhoneCTA location="not_found" />
      </div>
    </div>
  );
}
