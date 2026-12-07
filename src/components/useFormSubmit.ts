"use client";
import { useState, type FormEvent } from "react";

export type FormStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string; unavailable?: boolean };

export function useFormSubmit(endpoint: string, onSuccess?: () => void) {
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus({ state: "sending" });
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; code?: string };
      if (res.ok && json.ok) {
        setStatus({ state: "success" });
        form.reset();
        onSuccess?.();
      } else {
        setStatus({ state: "error", message: json.message || "Something went wrong. Nothing was sent.", unavailable: json.code === "not_configured" });
      }
    } catch {
      setStatus({ state: "error", message: "We could not reach the server. Nothing was sent." });
    }
  };
  return { status, submit };
}
