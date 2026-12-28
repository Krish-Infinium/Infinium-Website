/**
 * Independent validation and sanitization helpers for the Project Discussion
 * and General Inquiry forms. Keeps both form schemas decoupled while sharing
 * strict sanitization against header injection and XSS in HTML email bodies.
 */

const EMAIL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const PHONE_ALLOWED_RE = /^[+\d\s().-]{6,32}$/;

export const GENERAL_INQUIRY_TYPES = [
  "General Inquiry",
  "Project Related",
  "Other",
] as const;

export type GeneralInquiryType = (typeof GENERAL_INQUIRY_TYPES)[number];

export type ProjectDiscussionPayload = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  brief: string;
  consent: boolean;
  honeypot: string;
};

export type GeneralInquiryPayload = {
  name: string;
  email: string;
  phone: string;
  company: string;
  inquiryType: GeneralInquiryType | "";
  message: string;
  consent: boolean;
  honeypot: string;
};

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; spam?: boolean; error: string; fieldErrors: Record<string, string> };

/** Collapse accidental newlines in single-line header-safe fields to prevent CRLF injection. */
export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\0]+/g, " ").trim().slice(0, maxLength);
}

/** Normalize multi-line text while stripping NUL bytes and limiting length. */
export function sanitizeMultiLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").replace(/\r\n/g, "\n").trim().slice(0, maxLength);
}

/** Escape HTML entities before embedding user input in HTML email templates. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isValidEmailAddress(email: string): boolean {
  if (!email || email.length > 254) return false;
  if (/[\r\n\0]/.test(email)) return false;
  return EMAIL_RE.test(email);
}

export function validateProjectDiscussion(raw: unknown): ValidationResult<ProjectDiscussionPayload> {
  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      error: "Invalid submission payload.",
      fieldErrors: {},
    };
  }

  const input = raw as Record<string, unknown>;
  const honeypot = sanitizeSingleLine(input.website, 200);
  if (honeypot.length > 0) {
    return {
      ok: false,
      spam: true,
      error: "Submission could not be processed.",
      fieldErrors: {},
    };
  }

  const name = sanitizeSingleLine(input.name, 120);
  const email = sanitizeSingleLine(input.email, 254);
  const company = sanitizeSingleLine(input.company, 160);
  const phone = sanitizeSingleLine(input.phone, 40);
  const service = sanitizeSingleLine(input.service, 160);
  const budget = sanitizeSingleLine(input.budget, 120);
  const brief = sanitizeMultiLine(input.brief, 4000);
  const consent = input.consent === true;

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  }

  if (!isValidEmailAddress(email)) {
    fieldErrors.email = "Please enter a valid work or personal email address.";
  }

  if (phone && !PHONE_ALLOWED_RE.test(phone)) {
    fieldErrors.phone = "Please enter a valid phone number or leave it blank.";
  }

  if (!consent) {
    fieldErrors.consent = "Please confirm that you accept the Privacy Policy.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      company,
      phone,
      service,
      budget,
      brief,
      consent,
      honeypot,
    },
  };
}

export function validateGeneralInquiry(raw: unknown): ValidationResult<GeneralInquiryPayload> {
  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      error: "Invalid submission payload.",
      fieldErrors: {},
    };
  }

  const input = raw as Record<string, unknown>;
  const honeypot = sanitizeSingleLine(input.website, 200);
  if (honeypot.length > 0) {
    return {
      ok: false,
      spam: true,
      error: "Submission could not be processed.",
      fieldErrors: {},
    };
  }

  const name = sanitizeSingleLine(input.name, 120);
  const email = sanitizeSingleLine(input.email, 254);
  const phone = sanitizeSingleLine(input.phone, 40);
  const company = sanitizeSingleLine(input.company, 160);
  const rawType = sanitizeSingleLine(input.inquiryType, 60);
  const inquiryType = GENERAL_INQUIRY_TYPES.includes(rawType as GeneralInquiryType)
    ? (rawType as GeneralInquiryType)
    : "";
  const message = sanitizeMultiLine(input.message, 4000);
  const consent = input.consent === true;

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  }

  if (!isValidEmailAddress(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (phone && !PHONE_ALLOWED_RE.test(phone)) {
    fieldErrors.phone = "Please enter a valid phone number or leave it blank.";
  }

  if (message.length < 5) {
    fieldErrors.message = "Please enter your message or query (at least 5 characters).";
  }

  if (!consent) {
    fieldErrors.consent = "Please confirm that you accept the Privacy Policy.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone,
      company,
      inquiryType,
      message,
      consent,
      honeypot,
    },
  };
}
