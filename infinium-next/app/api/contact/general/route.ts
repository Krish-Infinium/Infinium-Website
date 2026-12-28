import { NextResponse } from "next/server";
import { isGeneralInquiryEnabled } from "@/lib/contact/config";
import { ContactConfigError, ContactDeliveryError, sendGeneralInquiryEmail } from "@/lib/contact/email";
import { checkRateLimit, extractClientIp, isDuplicateSubmission } from "@/lib/contact/rate-limit";
import { validateGeneralInquiry } from "@/lib/contact/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isGeneralInquiryEnabled()) {
    return NextResponse.json(
      { ok: false, error: "General inquiry form is currently unavailable." },
      { status: 404 },
    );
  }

  const clientIp = extractClientIp(request.headers);
  const limit = checkRateLimit("general-inquiry", clientIp);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many inquiries received. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request format." },
      { status: 400 },
    );
  }

  const validation = validateGeneralInquiry(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 },
    );
  }

  const { data } = validation;

  if (
    isDuplicateSubmission("general-inquiry", [
      data.email.toLowerCase(),
      data.inquiryType,
      data.message,
    ])
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "This inquiry was just submitted. Please wait a moment before sending again.",
      },
      { status: 409 },
    );
  }

  try {
    await sendGeneralInquiryEmail(data);
    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your general inquiry has been sent to our team, and we will get back to you shortly.",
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
        error: "An unexpected error occurred while sending your inquiry. Please try again later.",
      },
      { status: 500 },
    );
  }
}
