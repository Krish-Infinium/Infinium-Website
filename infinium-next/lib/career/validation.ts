import {
  isValidEmailAddress,
  sanitizeSingleLine,
} from "../contact/validation";

/**
 * Validation, sanitization, and magic-byte CV verification for the Sales Head
 * job application form. Uses zero external runtime dependencies and keeps all
 * checks independent from Project Discussion / General Inquiry validation.
 */

export const MAX_CV_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB (keeps multipart payload under Vercel's 4.5 MB limit)
export const ALLOWED_CV_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;

const PHONE_CHARACTERS_RE = /^\+?[\d\s().-]+$/;
const DECIMAL_NUMBER_RE = /^\d+(?:\.\d{1,2})?$/;
const WHOLE_NUMBER_RE = /^\d+$/;

export type CareerFormFields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  yearsExperience: string;
  currentCompany: string;
  currentCtc: string;
  expectedCtc: string;
  noticePeriod: string;
  honeypot: string;
};

export type VerifiedCvMetadata = {
  extension: ".pdf" | ".doc" | ".docx";
  mimeType: string;
  safeFilename: string;
};

export type CareerFieldValidationResult =
  | { ok: true; data: CareerFormFields }
  | { ok: false; spam?: boolean; error: string; fieldErrors: Record<string, string> };

export function isValidApplicantPhone(phone: string): boolean {
  if (!phone || phone.length > 32 || !PHONE_CHARACTERS_RE.test(phone)) {
    return false;
  }
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidNonNegativeDecimal(value: string, max = 1000): boolean {
  if (!DECIMAL_NUMBER_RE.test(value)) return false;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 && parsed <= max;
}

export function isValidNonNegativeInteger(value: string, max = 3650): boolean {
  if (!WHOLE_NUMBER_RE.test(value)) return false;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= max;
}

export function getFileExtension(filename: string): string {
  const clean = filename.trim().split(/[/\\]/).pop() ?? "";
  const dotIdx = clean.lastIndexOf(".");
  if (dotIdx <= 0) return "";
  return clean.slice(dotIdx).toLowerCase();
}

export function sanitizeAttachmentFilename(filename: string, ext: string): string {
  const base = (filename.trim().split(/[/\\]/).pop() ?? "resume")
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);
  return `${base || "resume"}${ext}`;
}

export function validateCareerFields(
  raw: Record<string, unknown>,
): CareerFieldValidationResult {
  const honeypot = sanitizeSingleLine(raw.website, 200);
  if (honeypot.length > 0) {
    return {
      ok: false,
      spam: true,
      error: "Submission could not be processed.",
      fieldErrors: {},
    };
  }

  const firstName = sanitizeSingleLine(raw.firstName, 80);
  const lastName = sanitizeSingleLine(raw.lastName, 80);
  const email = sanitizeSingleLine(raw.email, 254);
  const phone = sanitizeSingleLine(raw.phone, 32);
  const city = sanitizeSingleLine(raw.city, 100);
  const yearsExperience = sanitizeSingleLine(raw.yearsExperience, 16);
  const currentCompany = sanitizeSingleLine(raw.currentCompany, 160);
  const currentCtc = sanitizeSingleLine(raw.currentCtc, 16);
  const expectedCtc = sanitizeSingleLine(raw.expectedCtc, 16);
  const noticePeriod = sanitizeSingleLine(raw.noticePeriod, 12);

  const fieldErrors: Record<string, string> = {};

  if (firstName.length < 1) {
    fieldErrors.firstName = "Please enter your first name.";
  }

  if (lastName.length < 1) {
    fieldErrors.lastName = "Please enter your last name.";
  }

  if (!isValidEmailAddress(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!isValidApplicantPhone(phone)) {
    fieldErrors.phone = "Please enter a valid Indian or international phone number.";
  }

  if (city.length < 2) {
    fieldErrors.city = "Please enter your city.";
  }

  if (!isValidNonNegativeDecimal(yearsExperience, 70)) {
    fieldErrors.yearsExperience =
      "Please enter valid years of experience (e.g., 7 or 7.5).";
  }

  if (currentCompany.length < 1) {
    fieldErrors.currentCompany = "Please enter your current company.";
  }

  if (!isValidNonNegativeDecimal(currentCtc, 10000)) {
    fieldErrors.currentCtc = "Please enter a valid Current CTC in LPA (e.g., 18 or 18.5).";
  }

  if (!isValidNonNegativeDecimal(expectedCtc, 10000)) {
    fieldErrors.expectedCtc = "Please enter a valid Expected CTC in LPA (e.g., 24 or 24.5).";
  }

  if (!isValidNonNegativeInteger(noticePeriod, 365)) {
    fieldErrors.noticePeriod =
      "Please enter a valid non-negative whole number of notice period days.";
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
      firstName,
      lastName,
      email,
      phone,
      city,
      yearsExperience,
      currentCompany,
      currentCtc,
      expectedCtc,
      noticePeriod,
      honeypot,
    },
  };
}

/**
 * Inspect actual binary magic bytes to ensure uploaded file content matches
 * PDF, DOC (OLE2 Compound Document), or DOCX (OOXML ZIP containing word/ entries).
 */
export function verifyCvFileContent(
  filename: string,
  buffer: Uint8Array,
): { ok: true; meta: VerifiedCvMetadata } | { ok: false; error: string } {
  const ext = getFileExtension(filename);
  if (
    !ALLOWED_CV_EXTENSIONS.includes(ext as (typeof ALLOWED_CV_EXTENSIONS)[number])
  ) {
    return {
      ok: false,
      error: "Please upload a CV in PDF, DOC, or DOCX format only.",
    };
  }

  if (buffer.byteLength === 0) {
    return {
      ok: false,
      error: "The uploaded CV file is empty.",
    };
  }

  if (buffer.byteLength > MAX_CV_SIZE_BYTES) {
    return {
      ok: false,
      error: "CV file size must not exceed 4 MB.",
    };
  }

  const typedExt = ext as ".pdf" | ".doc" | ".docx";
  const safeFilename = sanitizeAttachmentFilename(filename, typedExt);

  if (typedExt === ".pdf") {
    // %PDF- signature (25 50 44 46 2D)
    const isPdf =
      buffer.byteLength >= 5 &&
      buffer[0] === 0x25 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x44 &&
      buffer[3] === 0x46 &&
      buffer[4] === 0x2d;
    if (!isPdf) {
      return {
        ok: false,
        error: "File contents do not match a valid PDF document.",
      };
    }
    return {
      ok: true,
      meta: { extension: ".pdf", mimeType: "application/pdf", safeFilename },
    };
  }

  if (typedExt === ".doc") {
    // OLE2 Compound File header: D0 CF 11 E0 A1 B1 1A E1
    const isOle2 =
      buffer.byteLength >= 8 &&
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0 &&
      buffer[4] === 0xa1 &&
      buffer[5] === 0xb1 &&
      buffer[6] === 0x1a &&
      buffer[7] === 0xe1;
    if (!isOle2) {
      return {
        ok: false,
        error: "File contents do not match a valid Microsoft Word (.doc) document.",
      };
    }
    return {
      ok: true,
      meta: { extension: ".doc", mimeType: "application/msword", safeFilename },
    };
  }

  // .docx: ZIP header PK\x03\x04 + OOXML markers ("[Content_Types].xml" and "word/")
  const isZip =
    buffer.byteLength >= 4 &&
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    (buffer[2] === 0x03 || buffer[2] === 0x05) &&
    (buffer[3] === 0x04 || buffer[3] === 0x06);

  if (!isZip) {
    return {
      ok: false,
      error: "File contents do not match a valid Word (.docx) document.",
    };
  }

  const ascii = Buffer.from(buffer).toString("latin1");
  if (!ascii.includes("word/") || !ascii.includes("[Content_Types].xml")) {
    return {
      ok: false,
      error: "File contents do not match a valid Word (.docx) document.",
    };
  }

  return {
    ok: true,
    meta: {
      extension: ".docx",
      mimeType:
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      safeFilename,
    },
  };
}
