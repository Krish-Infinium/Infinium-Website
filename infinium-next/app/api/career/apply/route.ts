import { NextResponse } from "next/server";
import {
  MAX_CV_SIZE_BYTES,
  validateCareerFields,
  verifyCvFileContent,
} from "@/lib/career/validation";
import {
  ContactConfigError,
  ContactDeliveryError,
  sendCareerApplicationEmail,
} from "@/lib/contact/email";
import {
  checkRateLimit,
  extractClientIp,
  isDuplicateSubmission,
} from "@/lib/contact/rate-limit";

export const runtime = "nodejs";

const MAX_MULTIPART_BYTES = 4_450_000; // < 4.5 MB to fit comfortably under Vercel's 4.5 MB request limit for 4 MB CV + fields

export async function POST(request: Request) {
  const clientIp = extractClientIp(request.headers);
  const limit = checkRateLimit("career-apply", clientIp);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many applications received. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_MULTIPART_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          error: "Request size exceeds the 4 MB CV upload limit.",
          fieldErrors: { cv: "CV file size must not exceed 4 MB." },
        },
        { status: 413 },
      );
    }
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid multipart form submission." },
      { status: 400 },
    );
  }

  const rawFields: Record<string, unknown> = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    yearsExperience: formData.get("yearsExperience"),
    currentCompany: formData.get("currentCompany"),
    currentCtc: formData.get("currentCtc"),
    expectedCtc: formData.get("expectedCtc"),
    noticePeriod: formData.get("noticePeriod"),
    website: formData.get("website"),
  };

  const fieldResult = validateCareerFields(rawFields);
  if (!fieldResult.ok && fieldResult.spam) {
    return NextResponse.json(
      { ok: false, error: fieldResult.error },
      { status: 400 },
    );
  }

  const cvEntry = formData.get("cv");
  const fieldErrors: Record<string, string> = fieldResult.ok
    ? {}
    : { ...fieldResult.fieldErrors };

  let verifiedBuffer: Buffer | null = null;
  let verifiedMeta:
    | { extension: ".pdf" | ".doc" | ".docx"; mimeType: string; safeFilename: string }
    | null = null;

  if (
    !cvEntry ||
    typeof cvEntry === "string" ||
    typeof cvEntry.arrayBuffer !== "function" ||
    !cvEntry.name ||
    cvEntry.size === 0
  ) {
    fieldErrors.cv =
      cvEntry && typeof cvEntry !== "string" && cvEntry.name && cvEntry.size === 0
        ? "The uploaded CV file is empty."
        : "Please upload your CV / Resume (PDF, DOC, or DOCX, max 4 MB).";
  } else if (cvEntry.size > MAX_CV_SIZE_BYTES) {
    fieldErrors.cv = "CV file size must not exceed 4 MB.";
  } else {
    const fileBytes = Buffer.from(await cvEntry.arrayBuffer());
    const cvCheck = verifyCvFileContent(cvEntry.name, fileBytes);
    if (!cvCheck.ok) {
      fieldErrors.cv = cvCheck.error;
    } else {
      verifiedBuffer = fileBytes;
      verifiedMeta = cvCheck.meta;
    }
  }

  if (!fieldResult.ok || !verifiedBuffer || !verifiedMeta || Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const { data } = fieldResult;

  if (
    isDuplicateSubmission("career-apply", [
      data.email.toLowerCase(),
      "sales-head",
      verifiedMeta.safeFilename,
      String(verifiedBuffer.byteLength),
    ])
  ) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "This application was just submitted. Please wait a moment before sending again.",
      },
      { status: 409 },
    );
  }

  try {
    await sendCareerApplicationEmail(data, {
      ...verifiedMeta,
      buffer: verifiedBuffer,
    });
    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your application for Sales Head has been submitted successfully.",
    });
  } catch (err) {
    if (err instanceof ContactConfigError) {
      return NextResponse.json(
        { ok: false, code: "SMTP_NOT_CONFIGURED", error: err.message },
        { status: 503 },
      );
    }
    if (err instanceof ContactDeliveryError) {
      return NextResponse.json(
        { ok: false, code: "DELIVERY_FAILED", error: err.message },
        { status: 502 },
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error:
          "An unexpected error occurred while submitting your application. Please try again later.",
      },
      { status: 500 },
    );
  }
}
