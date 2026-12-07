"use client";
import Link from "next/link";
import { Field, HoneypotField, SelectField, TextArea } from "./Fields";
import { useFormSubmit } from "./useFormSubmit";
import { PhoneLink } from "./PhoneCTA";
import { trackEvent } from "@/lib/tracking";

export function ContactForm() {
  const { status, submit } = useFormSubmit("/api/contact", () => trackEvent("contact_form_submit", { form: "contact" }));
  return (
    <form onSubmit={submit} className="relative space-y-5 rounded-2xl border border-line bg-card p-6 sm:p-8" noValidate={false}>
      <HoneypotField />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" id="name" autoComplete="name" />
        <Field label="Phone Number" id="phone" type="tel" autoComplete="tel" inputMode="tel" hint="Phone or email is needed so we can respond." />
        <Field label="Email Address" id="email" type="email" autoComplete="email" />
        <Field label="ZIP Code" id="zip" autoComplete="postal-code" inputMode="numeric" maxLength={10} />
      </div>
      <SelectField label="Type of Internet Service" id="serviceType">
        <option value="">Select one</option>
        <option>Fiber Internet</option>
        <option>Cable Internet</option>
        <option>Wireless Home Internet</option>
        <option>High-Speed Broadband</option>
        <option>New Internet Connection</option>
        <option>Not sure yet</option>
      </SelectField>
      <TextArea label="Message" id="message" />
      <div className="flex items-start gap-3 rounded-lg border border-line bg-bg2/60 p-4">
        <input id="consent" name="consent" type="checkbox" value="yes" required className="mt-1 h-4 w-4 accent-brand" />
        <label htmlFor="consent" className="text-sm leading-relaxed text-mute">
          I agree that Total Tech Net may use the information I submit to respond to my inquiry by phone, email or text message about
          internet connectivity options, and may share it with relevant internet service providers where needed to assist me. Message and
          data rates may apply. This does not sign me up for marketing. See our{" "}
          <Link href="/privacy-policy/" className="text-brand-hi underline underline-offset-2">Privacy Policy</Link>. <span className="text-brand-hi" aria-hidden="true">*</span>
        </label>
      </div>
      <button type="submit" disabled={status.state === "sending"} className="w-full rounded-lg bg-cta px-6 py-3.5 text-base font-semibold text-white hover:bg-[#1d4ed8] disabled:opacity-60 sm:w-auto">
        {status.state === "sending" ? "Sending…" : "Send Inquiry"}
      </button>
      <div aria-live="polite" role="status">
        {status.state === "success" && <p className="rounded-lg border border-cyan/40 bg-cyan/10 p-4 text-sm text-ink">Thank you. Your inquiry was delivered to our team.</p>}
        {status.state === "error" && (
          <p className="rounded-lg border border-red-400/40 bg-red-500/10 p-4 text-sm text-ink">
            {status.message} {status.unavailable && <>For the fastest help, please call <PhoneLink location="contact_form_error" />.</>}
          </p>
        )}
      </div>
    </form>
  );
}
