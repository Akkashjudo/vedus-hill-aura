"use client";

import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { callHref, siteConfig, whatsappHref } from "@/lib/site-config";

type FormState = {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  adults: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  adults: "",
  message: "",
};

const phonePattern = /^[6-9]\d{9}$/;

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const setField = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    const digitsOnly = form.phone.replace(/\D/g, "").slice(-10);
    if (!form.phone.trim()) {
      next.phone = "Please enter your phone number.";
    } else if (!phonePattern.test(digitsOnly)) {
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.checkIn) next.checkIn = "Select a check-in date.";
    if (!form.checkOut) next.checkOut = "Select a check-out date.";
    if (form.checkIn && form.checkOut && form.checkOut < form.checkIn) {
      next.checkOut = "Check-out must be after check-in.";
    }
    return next;
  };

  const buildMessage = () =>
    [
      "Hi, I would like to check availability at Vedu's Hill Aura.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      form.adults && `Adults: ${form.adults}`,
      form.message && `Message: ${form.message}`,
      "Please share the available dates and booking details.",
    ]
      .filter(Boolean)
      .join("\n");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    window.open(whatsappHref(buildMessage()), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setForm(initialState);
    window.setTimeout(() => setSubmitting(false), 2000);
  };

  const fieldClass = (field: keyof FormState) =>
    `w-full rounded-xl border bg-stone-50 px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-pine-600 ${
      errors[field] ? "border-red-400" : "border-border-soft"
    }`;

  return (
    <section id="contact" className="py-24 sm:py-32 bg-bg-page">
      <div className="container-luxe grid lg:grid-cols-5 gap-12 lg:gap-16">
        <div className="lg:col-span-2">
          <Reveal>
            <p className="kicker">Contact</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              Plan Your Stay
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Send your dates and we&rsquo;ll confirm availability directly — no waiting on an
              OTA support ticket.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-9 space-y-5">
              <li className="flex gap-3.5">
                <MapPin size={19} className="mt-0.5 shrink-0 text-pine-700" />
                <span className="text-sm text-ink-700 leading-relaxed">{siteConfig.address.full}</span>
              </li>
              <li className="flex gap-3.5">
                <Phone size={19} className="mt-0.5 shrink-0 text-pine-700" />
                <a href={callHref} className="text-sm text-ink-700 hover:text-pine-900">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3.5">
                <Mail size={19} className="mt-0.5 shrink-0 text-pine-700" />
                <a href={`mailto:${siteConfig.contact.email}`} className="text-sm text-ink-700 hover:text-pine-900">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex gap-3.5">
                <Clock size={19} className="mt-0.5 shrink-0 text-pine-700" />
                <span className="text-sm text-ink-700 leading-relaxed">
                  Check-in {siteConfig.hours.checkIn} &middot; Check-out {siteConfig.hours.checkOut}
                  <br />
                  WhatsApp support available all day
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.16} className="lg:col-span-3">
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl border border-border-soft bg-bg-panel p-7 sm:p-9 shadow-soft"
          >
            {submitted && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-xl border border-pine-600/30 bg-pine-900/5 px-4 py-3.5"
              >
                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-pine-700" />
                <p className="text-sm text-pine-900 leading-relaxed">
                  WhatsApp opened in a new tab with your details filled in — send the message
                  there and we&rsquo;ll confirm your dates shortly.
                </p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-ink-800 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  value={form.name}
                  onChange={setField("name")}
                  placeholder="Your name"
                  className={fieldClass("name")}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-ink-800 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  inputMode="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  value={form.phone}
                  onChange={setField("phone")}
                  placeholder="98765 43210"
                  className={fieldClass("phone")}
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1.5 text-xs text-red-500">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="checkIn" className="block text-sm font-medium text-ink-800 mb-2">
                  Check-in Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="checkIn"
                  type="date"
                  required
                  aria-invalid={Boolean(errors.checkIn)}
                  aria-describedby={errors.checkIn ? "checkin-error" : undefined}
                  value={form.checkIn}
                  onChange={setField("checkIn")}
                  className={fieldClass("checkIn")}
                />
                {errors.checkIn && (
                  <p id="checkin-error" className="mt-1.5 text-xs text-red-500">
                    {errors.checkIn}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="checkOut" className="block text-sm font-medium text-ink-800 mb-2">
                  Check-out Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="checkOut"
                  type="date"
                  required
                  aria-invalid={Boolean(errors.checkOut)}
                  aria-describedby={errors.checkOut ? "checkout-error" : undefined}
                  value={form.checkOut}
                  onChange={setField("checkOut")}
                  className={fieldClass("checkOut")}
                />
                {errors.checkOut && (
                  <p id="checkout-error" className="mt-1.5 text-xs text-red-500">
                    {errors.checkOut}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="adults" className="block text-sm font-medium text-ink-800 mb-2">
                Number of Adults
              </label>
              <input
                id="adults"
                type="number"
                min={1}
                max={siteConfig.pricing.maxOccupancy}
                value={form.adults}
                onChange={setField("adults")}
                placeholder="e.g. 6"
                className={fieldClass("adults")}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block text-sm font-medium text-ink-800 mb-2">
                Message (optional)
              </label>
              <textarea
                id="message"
                rows={3}
                value={form.message}
                onChange={setField("message")}
                placeholder="Anything else we should know?"
                className={`${fieldClass("message")} resize-none`}
              />
            </div>

            <p className="mt-4 text-xs text-ink-400">
              Submitting opens WhatsApp with your details pre-filled — nothing is sent without
              your confirmation.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="magnetic-btn mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-pine-800 px-6 py-3.5 text-sm font-semibold text-stone-50 shadow-soft transition-colors hover:bg-pine-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Opening WhatsApp…" : "Send & Continue on WhatsApp"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
