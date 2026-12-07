import { handleForm, isEmail } from "@/lib/formApi";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handleForm(req, "privacy_request", (d) => {
    if (!d.name) return "Please enter your name.";
    if (!d.requestType) return "Please choose a request type.";
    if (!d.phone && !d.email) return "Please provide an email address or phone number so we can verify and respond.";
    if (d.email && !isEmail(d.email)) return "Please enter a valid email address.";
    return null;
  });
}
