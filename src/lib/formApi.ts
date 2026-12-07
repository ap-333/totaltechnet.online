import { NextResponse } from "next/server";

/** Shared handler: validates, then forwards to FORM_WEBHOOK_URL. Never reports success without a delivery. */
export async function handleForm(req: Request, kind: "contact" | "privacy_request", validate: (d: Record<string, string>) => string | null) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(body)) if (typeof v === "string") data[k] = v.trim().slice(0, 4000);

  if (data.website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots
  const err = validate(data);
  if (err) return NextResponse.json({ ok: false, message: err }, { status: 422 });

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json(
      { ok: false, code: "not_configured", message: "Online submission is not available right now. Nothing was sent." },
      { status: 503 },
    );
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, receivedAt: new Date().toISOString(), site: "totaltechnet.online", ...data }),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, message: "We could not deliver your submission. Nothing was sent." }, { status: 502 });
  }
}

export const isEmail = (s?: string) => !!s && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
