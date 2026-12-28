"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { contactPage } from "../../data/contact";
import { contactDetails } from "../../data/home";
import { companyEmail } from "../site-nav";
import { validateProjectDiscussion } from "@/lib/contact/validation";

const fieldClass =
  "w-full min-h-11 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-[#8fa0b3] transition focus:border-brand-cyan focus:bg-white/[0.09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan disabled:cursor-not-allowed disabled:opacity-60";

type FormValues = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  brief: string;
  consent: boolean;
  website: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  brief: "",
  consent: false,
  website: "",
};

/**
 * Interactive Project Discussion enquiry form used on /contact and /#contact.
 * Keeps the original visual layout and fields (with Project Brief optional) and
 * submits securely via POST /api/contact/project.
 */
export default function EnquiryForm() {
  const { form } = contactPage;
  const formId = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const submittingRef = useRef(false);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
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

    const validation = validateProjectDiscussion(values);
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
      const response = await fetch("/api/contact/project", {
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
            `Unable to send your enquiry right now. Please email ${companyEmail} or call ${contactDetails.phoneLabel}.`,
        );
        return;
      }

      setStatus("success");
      setFeedback(
        result.message ??
          "Thank you. Your project enquiry has been sent to our team, and we will respond to your email shortly.",
      );
      setValues(initialValues);
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending your enquiry. Please try again or email ${companyEmail}.`,
      );
    } finally {
      submittingRef.current = false;
    }
  }

  const isBusy = status === "submitting";

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate aria-busy={isBusy}>
        {/* Hidden honeypot field to deter automated spam without bothering human visitors */}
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
          {form.fields.slice(0, 4).map((f) => {
            const key = f.name as "name" | "email" | "company" | "phone";
            const errorMsg = fieldErrors[key];
            const inputId = `${formId}-${key}`;
            return (
              <div key={f.name}>
                <label htmlFor={inputId} className="sr-only">
                  {f.label}
                </label>
                <input
                  id={inputId}
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  required={f.required}
                  disabled={isBusy}
                  autoComplete={
                    key === "name"
                      ? "name"
                      : key === "email"
                        ? "email"
                        : key === "company"
                          ? "organization"
                          : "tel"
                  }
                  value={values[key]}
                  onChange={(e) => updateField(key, e.target.value)}
                  aria-invalid={Boolean(errorMsg)}
                  aria-describedby={errorMsg ? `${inputId}-error` : undefined}
                  className={`${fieldClass} ${errorMsg ? "border-rose-400" : ""}`}
                />
                {errorMsg && (
                  <p id={`${inputId}-error`} role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errorMsg}
                  </p>
                )}
              </div>
            );
          })}

          <div className="sm:col-span-2">
            <label htmlFor={`${formId}-service`} className="sr-only">
              {form.select.label}
            </label>
            <select
              id={`${formId}-service`}
              name={form.select.name}
              disabled={isBusy}
              value={values.service}
              onChange={(e) => updateField("service", e.target.value)}
              className={fieldClass}
            >
              {form.select.options.map((o) =>
                o.type === "option" ? (
                  <option key={o.label} value={o.value} className="text-black">
                    {o.label}
                  </option>
                ) : (
                  <optgroup key={o.label} label={o.label} className="text-black">
                    {o.options.map((label) => (
                      <option key={label} value={label}>
                        {label}
                      </option>
                    ))}
                  </optgroup>
                ),
              )}
            </select>
          </div>

          {form.fields.slice(4).map((f) => {
            const inputId = `${formId}-budget`;
            return (
              <div key={f.name} className="sm:col-span-2">
                <label htmlFor={inputId} className="sr-only">
                  {f.label}
                </label>
                <input
                  id={inputId}
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  disabled={isBusy}
                  value={values.budget}
                  onChange={(e) => updateField("budget", e.target.value)}
                  className={fieldClass}
                />
              </div>
            );
          })}

          <div className="sm:col-span-2">
            <label htmlFor={`${formId}-brief`} className="sr-only">
              {form.textarea.label}
            </label>
            <textarea
              id={`${formId}-brief`}
              name={form.textarea.name}
              placeholder={form.textarea.placeholder}
              rows={5}
              disabled={isBusy}
              value={values.brief}
              onChange={(e) => updateField("brief", e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-consent`}
              className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#c8d4e0]"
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
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-brand-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
              />
              <span>
                I consent to Infinium Solution processing my enquiry details in accordance with the{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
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
                className="mt-1.5 text-xs text-rose-300"
              >
                {fieldErrors.consent}
              </p>
            )}
          </div>

          {status === "success" && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-sm leading-6 text-emerald-100 sm:col-span-2"
            >
              {feedback}
            </div>
          )}

          {status === "error" && feedback && (
            <div
              role="alert"
              aria-live="assertive"
              className="rounded-xl border border-rose-400/40 bg-rose-500/15 p-4 text-sm leading-6 text-rose-100 sm:col-span-2"
            >
              {feedback}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isBusy}
              className="inf-btn-primary inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-brand-cyan px-6 py-3 text-sm font-bold text-[#041016] transition hover:bg-[#5cd8e4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBusy ? "Sending Enquiry…" : form.submitLabel}
            </button>
            <p className="text-xs text-[#9fb0c2]">{form.note}</p>
          </div>
        </div>
      </form>
    </div>
  );
}
