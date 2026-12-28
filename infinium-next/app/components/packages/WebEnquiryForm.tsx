"use client";

import { companyEmail } from "../site-nav";
import type { WebPackagesPage } from "../../data/packages/types";

/**
 * BACKEND STATUS: there is NO server endpoint for this form yet.
 * The original page did not post the enquiry anywhere either: on submit it opened the visitor's own email
 * app with a pre-filled draft addressed to the company email, and the page said so in the disclaimer below.
 * This component keeps exactly that behaviour; nothing is sent from the website and no success message is shown.
 *
 * To submit directly from the website, an approved backend endpoint is required (for example a Next.js route
 * handler plus an email/CRM service, with spam protection and a privacy notice). Until one is approved,
 * leave PACKAGE_ENQUIRY_ENDPOINT as null.
 */
const PACKAGE_ENQUIRY_ENDPOINT: string | null = null;

const FIELD_ORDER = ["name", "email", "company", "phone", "service", "budget", "brief"] as const;
const LABELS = ["Name", "Email", "Company", "Phone", "Service", "Budget", "Project brief"];

export default function WebEnquiryForm({ form }: { form: WebPackagesPage["contact"]["form"] }) {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.reportValidity()) return;
    if (PACKAGE_ENQUIRY_ENDPOINT) return; // reserved for an approved backend (not implemented)
    const data = new FormData(f);
    const body = FIELD_ORDER.map((key, i) => `${LABELS[i]}: ${data.get(key) || "Not specified"}`).join("\n");
    window.location.href = `mailto:${companyEmail}?subject=${encodeURIComponent(
      "Website Development Packages Enquiry",
    )}&body=${encodeURIComponent(body)}`;
  };

  const field = (name: string) => form.fields.find((x) => x.name === name)!;
  const input = (name: string) => {
    const x = field(name);
    const common = {
      "aria-label": x.label,
      name: x.name,
      placeholder: x.placeholder,
      required: x.required || undefined,
      autoComplete: x.autocomplete ?? undefined,
    };
    return name === "brief" ? (
      <textarea {...common} />
    ) : (
      <input {...common} type={x.type === "text" ? undefined : x.type} />
    );
  };

  return (
    <form className="pkw-contact-form pkw-v40-contact-form" id="v40-package-enquiry" onSubmit={onSubmit}>
      {input("name")}
      {input("email")}
      {input("company")}
      {input("phone")}
      <select aria-label="Select Service" className="pkw-inf-service-select" name="service" defaultValue="">
        {form.serviceOptions.map((o) =>
          "group" in o ? (
            <optgroup key={o.group} label={o.group}>
              {o.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </optgroup>
          ) : (
            <option key={o.label} value={o.value}>
              {o.label}
            </option>
          ),
        )}
      </select>
      {input("budget")}
      {input("brief")}
      <button className="pkw-btn pkw-primary" type="submit">
        {form.submitLabel}
      </button>
      <p className="pkw-v40-form-disclaimer" role="status">
        {form.disclaimer}
      </p>
    </form>
  );
}
