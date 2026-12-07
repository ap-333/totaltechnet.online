import { handleForm, isEmail } from "@/lib/formApi";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handleForm(req, "contact", (d) => {
    if (!d.phone && !d.email) return "Please provide a phone number or an email address so we can respond.";
    if (d.email && !isEmail(d.email)) return "Please enter a valid email address.";
    if (d.zip && !/^\d{5}(-\d{4})?$/.test(d.zip)) return "Please enter a valid 5-digit ZIP code.";
    if (d.consent !== "yes") return "Please confirm that we may contact you about your inquiry.";
    return null;
  });
}
