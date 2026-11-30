import { person } from "@/lib/site";

/**
 * EmailJS public settings. These three values are public by design.
 * Never put an EmailJS private key, SMTP password, or other secret here.
 */
export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? "",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? "",
};

export const emailDeliveryConfigured = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey,
);

export function missingEmailjsSettings() {
  const missing: string[] = [];
  if (!emailjsConfig.serviceId) missing.push("Service ID");
  if (!emailjsConfig.templateId) missing.push("Template ID");
  if (!emailjsConfig.publicKey) missing.push("Public Key");
  return missing;
}

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export class ContactDeliveryError extends Error {
  readonly reason: "unconfigured" | "rejected";

  constructor(reason: "unconfigured" | "rejected") {
    super(reason);
    this.name = "ContactDeliveryError";
    this.reason = reason;
  }
}

/** Sends through EmailJS and resolves only when the service accepts the message. */
export async function sendContactMessage(payload: ContactPayload) {
  if (!emailDeliveryConfigured) {
    throw new ContactDeliveryError("unconfigured");
  }

  const emailjs = await import("@emailjs/browser");
  const result = await emailjs.send(
    emailjsConfig.serviceId,
    emailjsConfig.templateId,
    {
      from_name: payload.name,
      from_email: payload.email,
      reply_to: payload.email,
      subject: payload.subject,
      message: payload.message,
      to_email: person.email,
    },
    { publicKey: emailjsConfig.publicKey },
  );

  if (result.status !== 200) {
    throw new ContactDeliveryError("rejected");
  }

  return result;
}
