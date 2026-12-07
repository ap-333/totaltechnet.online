"use client";
import { useState, type FormEvent } from "react";

export type FormStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string; unavailable?: boolean };

/**
 * The site is a static export, so forms post straight to an external form endpoint
 * (Formspree, Make, Zapier, a CRM webhook, etc.) set in NEXT_PUBLIC_FORM_ENDPOINT.
 * With no endpoint configured the form honestly reports that nothing was sent.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || "";
const isEmail = (s?: string) => !!s && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export function useFormSubmit(kind: "contact" | "privacy_request", onSuccess?: () => void) {
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  const validate = (d: Record<string, string>): string | null => {
    if (kind === "contact") {
      if (!d.phone && !d.email) return "Please provide a phone number or an email address so we can respond.";
      if (d.zip && !/^\d{5}(-\d{4})?$/.test(d.zip)) return "Please enter a valid 5-digit ZIP code.";
      if (d.consent !== "yes") return "Please confirm that we may contact you about your inquiry.";
    } else {
      if (!d.name) return "Please enter your name.";
      if (!d.requestType) return "Please choose a request type.";
      if (!d.phone && !d.email) return "Please provide an email address or phone number so we can verify and respond.";
    }
    if (d.email && !isEmail(d.email)) return "Please enter a valid email address.";
    return null;
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    for (const k of Object.keys(data)) data[k] = String(data[k]).trim().slice(0, 4000);
    if (data.website) return; // honeypot: bots only
    const err = validate(data);
    if (err) return setStatus({ state: "error", message: err });
    if (!ENDPOINT) {
      return setStatus({ state: "error", message: "Online submission is not available right now. Nothing was sent.", unavailable: true });
    }
    setStatus({ state: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ kind, site: "totaltechnet.online", sentAt: new Date().toISOString(), ...data }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ state: "success" });
      form.reset();
      onSuccess?.();
    } catch {
      setStatus({ state: "error", message: "We could not deliver your submission. Nothing was sent." });
    }
  };
  return { status, submit };
}
