"use client";
import { PhoneCTA } from "@/components/PhoneCTA";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-x py-28 text-center">
      <h1 className="text-4xl font-extrabold">Something went wrong</h1>
      <p className="mx-auto mt-4 max-w-md text-mute">Please try again, or call us and we will help directly.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="rounded-lg border border-line px-5 py-3 text-sm font-semibold hover:border-brand">Try again</button>
        <PhoneCTA location="error_page" />
      </div>
    </div>
  );
}
