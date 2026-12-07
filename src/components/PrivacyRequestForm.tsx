"use client";
import { Field, HoneypotField, SelectField, TextArea } from "./Fields";
import { useFormSubmit } from "./useFormSubmit";
import { PhoneLink } from "./PhoneCTA";

export function PrivacyRequestForm() {
  const { status, submit } = useFormSubmit("/api/privacy-request");
  return (
    <form onSubmit={submit} className="relative not-prose space-y-5 rounded-2xl border border-line bg-card p-6 sm:p-8">
      <HoneypotField />
      <SelectField label="Request type" id="requestType" required>
        <option value="">Select one</option>
        <option value="opt_out_sale_share">Opt out of sale or sharing of my personal information</option>
        <option value="limit_targeted_ads">Opt out of targeted advertising</option>
        <option value="know_access">Know / access my personal information</option>
        <option value="delete">Delete my personal information</option>
        <option value="correct">Correct my personal information</option>
        <option value="other">Other privacy question</option>
      </SelectField>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" id="name" required autoComplete="name" />
        <Field label="State of residence" id="state" autoComplete="address-level1" />
        <Field label="Email Address" id="email" type="email" autoComplete="email" hint="Email or phone is needed so we can verify and respond." />
        <Field label="Phone Number" id="phone" type="tel" autoComplete="tel" />
      </div>
      <TextArea label="Details" id="details" rows={4} />
      <p className="text-xs leading-relaxed text-mute">We will use this information only to verify and process your request. We may contact you to confirm your identity.</p>
      <button type="submit" disabled={status.state === "sending"} className="rounded-lg bg-cta px-6 py-3.5 text-base font-semibold text-white hover:bg-[#1d4ed8] disabled:opacity-60">
        {status.state === "sending" ? "Submitting…" : "Submit Request"}
      </button>
      <div aria-live="polite" role="status">
        {status.state === "success" && <p className="rounded-lg border border-cyan/40 bg-cyan/10 p-4 text-sm text-ink">Your request was delivered. We will respond as required by applicable law.</p>}
        {status.state === "error" && (
          <p className="rounded-lg border border-red-400/40 bg-red-500/10 p-4 text-sm text-ink">
            {status.message} {status.unavailable && <>You can make your request by phone: <PhoneLink location="privacy_form_error" />.</>}
          </p>
        )}
      </div>
    </form>
  );
}
