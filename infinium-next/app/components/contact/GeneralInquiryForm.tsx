"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { generalInquirySection } from "../../data/contact";
import { contactDetails } from "../../data/home";
import { companyEmail } from "../site-nav";
import { GENERAL_INQUIRY_TYPES, validateGeneralInquiry } from "@/lib/contact/validation";

const lightFieldClass =
  "w-full min-h-11 rounded-xl border border-[#cbdde5] bg-[#fbfdfe] px-4 py-3 text-sm text-[#104d78] placeholder:text-[#6b7f93] transition focus:border-[#0b93a8] focus:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8] disabled:cursor-not-allowed disabled:opacity-60";

type GeneralValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  inquiryType: string;
  message: string;
  consent: boolean;
  website: string;
};

const initialGeneralValues: GeneralValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  inquiryType: "",
  message: "",
  consent: false,
  website: "",
};

/**
 * Independent General Inquiry form component rendered optionally on /contact.
 * Can be disabled via NEXT_PUBLIC_ENABLE_GENERAL_INQUIRY=false or safely removed
 * from app/contact/page.tsx without touching Project Discussion or other routes.
 */
export default function GeneralInquiryForm({ enabled = true }: { enabled?: boolean }) {
  const formId = useId();
  const [values, setValues] = useState<GeneralValues>(initialGeneralValues);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const submittingRef = useRef(false);

  if (!enabled) {
    return null;
  }

  function updateField<K extends keyof GeneralValues>(key: K, value: GeneralValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const validation = validateGeneralInquiry(values);
    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setStatus("error");
      setFeedback(validation.error);
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setFieldErrors({});
    setFeedback("");

    try {
      const response = await fetch("/api/contact/general", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: string; fieldErrors?: Record<string, string> }
        | null;

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          result?.error ??
            `Unable to send your inquiry right now. Please email ${companyEmail} or call ${contactDetails.phoneLabel}.`,
        );
        return;
      }

      setStatus("success");
      setFeedback(
        result.message ??
          "Thank you. Your general inquiry has been sent to our team, and we will get back to you shortly.",
      );
      setValues(initialGeneralValues);
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending your inquiry. Please try again or email ${companyEmail}.`,
      );
    } finally {
      submittingRef.current = false;
    }
  }

  const isBusy = status === "submitting";

  return (
    <div className="rounded-2xl border border-[#dce8ee] bg-white p-6 shadow-xs sm:p-8">
      <form onSubmit={handleSubmit} noValidate aria-busy={isBusy}>
        {/* Hidden honeypot field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor={`${formId}-website`}>Leave this field blank</label>
          <input
            id={`${formId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-name`} className="sr-only">
              Full Name
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              placeholder="Full Name *"
              required
              disabled={isBusy}
              autoComplete="name"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? `${formId}-name-error` : undefined}
              className={`${lightFieldClass} ${fieldErrors.name ? "border-rose-500" : ""}`}
            />
            {fieldErrors.name && (
              <p id={`${formId}-name-error`} role="alert" className="mt-1.5 text-xs text-rose-700">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-email`} className="sr-only">
              Email Address
            </label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              placeholder="Email Address *"
              required
              disabled={isBusy}
              autoComplete="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? `${formId}-email-error` : undefined}
              className={`${lightFieldClass} ${fieldErrors.email ? "border-rose-500" : ""}`}
            />
            {fieldErrors.email && (
              <p id={`${formId}-email-error`} role="alert" className="mt-1.5 text-xs text-rose-700">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-phone`} className="sr-only">
              Phone Number (Optional)
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              placeholder="Phone Number (Optional)"
              disabled={isBusy}
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? `${formId}-phone-error` : undefined}
              className={`${lightFieldClass} ${fieldErrors.phone ? "border-rose-500" : ""}`}
            />
            {fieldErrors.phone && (
              <p id={`${formId}-phone-error`} role="alert" className="mt-1.5 text-xs text-rose-700">
                {fieldErrors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formId}-company`} className="sr-only">
              Company Name (Optional)
            </label>
            <input
              id={`${formId}-company`}
              name="company"
              type="text"
              placeholder="Company Name (Optional)"
              disabled={isBusy}
              autoComplete="organization"
              value={values.company}
              onChange={(e) => updateField("company", e.target.value)}
              className={lightFieldClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={`${formId}-type`} className="sr-only">
              Inquiry Type (Optional)
            </label>
            <select
              id={`${formId}-type`}
              name="inquiryType"
              disabled={isBusy}
              value={values.inquiryType}
              onChange={(e) => updateField("inquiryType", e.target.value)}
              className={lightFieldClass}
            >
              <option value="">Inquiry Type (Optional)</option>
              {GENERAL_INQUIRY_TYPES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={`${formId}-message`} className="sr-only">
              Message or Query
            </label>
            <textarea
              id={`${formId}-message`}
              name="message"
              placeholder="Message / Query *"
              required
              rows={4}
              disabled={isBusy}
              value={values.message}
              onChange={(e) => updateField("message", e.target.value)}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? `${formId}-message-error` : undefined}
              className={`${lightFieldClass} ${fieldErrors.message ? "border-rose-500" : ""}`}
            />
            {fieldErrors.message && (
              <p
                id={`${formId}-message-error`}
                role="alert"
                className="mt-1.5 text-xs text-rose-700"
              >
                {fieldErrors.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-consent`}
              className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#415364]"
            >
              <input
                id={`${formId}-consent`}
                name="consent"
                type="checkbox"
                required
                disabled={isBusy}
                checked={values.consent}
                onChange={(e) => updateField("consent", e.target.checked)}
                aria-invalid={Boolean(fieldErrors.consent)}
                aria-describedby={fieldErrors.consent ? `${formId}-consent-error` : undefined}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#9fb5c6] accent-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
              />
              <span>
                I consent to Infinium Solution processing my inquiry in accordance with the{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
                >
                  Privacy Policy
                </Link>
                . <span aria-hidden="true">*</span>
              </span>
            </label>
            {fieldErrors.consent && (
              <p
                id={`${formId}-consent-error`}
                role="alert"
                className="mt-1.5 text-xs text-rose-700"
              >
                {fieldErrors.consent}
              </p>
            )}
          </div>

          {status === "success" && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900 sm:col-span-2"
            >
              {feedback}
            </div>
          )}

          {status === "error" && feedback && (
            <div
              role="alert"
              aria-live="assertive"
              className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm leading-6 text-rose-900 sm:col-span-2"
            >
              {feedback}
            </div>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#104d78] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBusy ? "Sending Inquiry…" : generalInquirySection.submitLabel}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
