"use client";

import { contactCopy } from "@/lib/data";
import {
  ContactDeliveryError,
  emailDeliveryConfigured,
  missingEmailjsSettings,
  sendContactMessage,
  type ContactPayload,
} from "@/lib/contact";
import { person } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { Words } from "@/components/Words";
import { Download, LoaderCircle, Mail, Phone, Send } from "lucide-react";
import { FormEvent, useRef, useState } from "react";

type Errors = Partial<Record<keyof ContactPayload, string>>;
type Notice = { tone: "sent" | "error"; text: string };

const empty: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values: ContactPayload): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.subject.trim().length < 3) errors.subject = "Enter a subject of at least 3 characters.";
  if (values.message.trim().length < 10) errors.message = "Enter a message of at least 10 characters.";
  if (values.message.trim().length > 5000) errors.message = "Keep the message under 5000 characters.";
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const sending = useRef(false);

  function update<K extends keyof ContactPayload>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const payload: ContactPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };
    const nextErrors = validate(payload);
    setErrors(nextErrors);
    setNotice(null);
    if (Object.keys(nextErrors).length > 0) return;

    sending.current = true;
    setPending(true);
    try {
      await sendContactMessage(payload);
      setValues(empty);
      setNotice({
        tone: "sent",
        text: `Your message was accepted for delivery to ${person.email}.`,
      });
    } catch (error) {
      const unconfigured = error instanceof ContactDeliveryError && error.reason === "unconfigured";
      setNotice({
        tone: "error",
        text: unconfigured
          ? `The message was not sent. EmailJS still needs ${missingEmailjsSettings().join(" and ")}. Add those public values, restart the site, and try again. You can also email ${person.email} directly.`
          : `The email service did not accept this message, so it was not delivered. Email ${person.email} directly, or try again in a moment.`,
      });
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <section id="contact" data-surface="light" className="section band band-light scroll-mt-24" aria-labelledby="contact-title">
      <div className="shell">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">
              08 <span className="mx-2 text-faint">/</span> Contact
            </p>
            <h2
              id="contact-title"
              className="split-title contact-display mt-4 font-display font-medium tracking-[-0.045em] text-ink"
            >
              <Words text={contactCopy.headline} />
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg">{contactCopy.text}</p>

            <ul className="contact-links mt-8 space-y-3">
              <li className="contact-link">
                <a
                  className="card card-hover flex items-center gap-4 px-4 py-4"
                  href={`mailto:${contactCopy.email}`}
                >
                  <Mail className="text-glow" size={18} aria-hidden />
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Email</span>
                    <span className="mt-1 block text-sm text-ink">{contactCopy.email}</span>
                  </span>
                </a>
              </li>
              <li className="contact-link">
                <a className="card card-hover flex items-center gap-4 px-4 py-4" href={contactCopy.phoneHref}>
                  <Phone className="text-glow" size={18} aria-hidden />
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Phone</span>
                    <span className="mt-1 block text-sm text-ink">{contactCopy.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="contact-link">
                <a
                  className="card card-hover flex items-center gap-4 px-4 py-4"
                  href={contactCopy.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInMark className="text-glow" />
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-muted uppercase">LinkedIn</span>
                    <span className="mt-1 block text-sm break-all text-ink">towseef-ahmad-879654299</span>
                  </span>
                </a>
              </li>
            </ul>

            <a className="btn btn-ghost mt-6" href={person.cvPath} download={person.cvFileName}>
              <Download aria-hidden size={18} />
              Download My CV
            </a>
          </div>

          <Reveal delay={0.08}>
            <form className="card contact-panel p-5 sm:p-7" onSubmit={onSubmit} noValidate aria-busy={pending}>
              <h3 className="font-display text-2xl tracking-[-0.03em] text-ink">Send a message</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {emailDeliveryConfigured
                  ? `The form delivers your note to ${person.email}. A success message appears only after EmailJS accepts it.`
                  : `EmailJS still needs ${missingEmailjsSettings().join(" and ")}. The form will not send until those public values are added.`}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Full Name"
                  value={values.name}
                  error={errors.name}
                  autoComplete="name"
                  disabled={pending}
                  onChange={(value) => update("name", value)}
                />
                <Field
                  id="email"
                  label="Email Address"
                  type="email"
                  value={values.email}
                  error={errors.email}
                  autoComplete="email"
                  disabled={pending}
                  onChange={(value) => update("email", value)}
                />
              </div>
              <div className="mt-4">
                <Field
                  id="subject"
                  label="Subject"
                  value={values.subject}
                  error={errors.subject}
                  disabled={pending}
                  onChange={(value) => update("subject", value)}
                />
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="mb-2 block text-sm text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  disabled={pending}
                  className="field resize-y"
                  value={values.message}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  onChange={(event) => update("message", event.target.value)}
                />
                {errors.message ? (
                  <p id="message-error" className="form-error mt-2 text-sm">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button className="btn btn-primary mt-6 w-full sm:w-auto" type="submit" disabled={pending}>
                {pending ? <LoaderCircle className="animate-spin" aria-hidden size={18} /> : <Send aria-hidden size={18} />}
                {pending ? "Sending" : "Send message"}
              </button>

              <div className="mt-4 min-h-6" aria-live="polite">
                {notice ? (
                  <p className={`form-alert ${notice.tone === "error" ? "form-alert-error" : "form-alert-success"}`} role={notice.tone === "error" ? "alert" : "status"}>
                    {notice.text}
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16" strokeLinecap="round" />
      <circle cx="8" cy="8" r="0.8" fill="currentColor" stroke="none" />
      <path d="M12 16v-3.2a1.8 1.8 0 0 1 3.6 0V16" strokeLinecap="round" />
    </svg>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  disabled,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  disabled?: boolean;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required
        disabled={disabled}
        autoComplete={autoComplete}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={errorId} className="form-error mt-2 text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}
