import { NextResponse } from "next/server";
import { ContactConfigError, ContactDeliveryError, sendProjectDiscussionEmail } from "@/lib/contact/email";
import { checkRateLimit, extractClientIp, isDuplicateSubmission } from "@/lib/contact/rate-limit";
import { validateProjectDiscussion } from "@/lib/contact/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const clientIp = extractClientIp(request.headers);
  const limit = checkRateLimit("project-discussion", clientIp);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions received. Please wait a few minutes before trying again.",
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

  const validation = validateProjectDiscussion(body);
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
    isDuplicateSubmission("project-discussion", [
      data.email.toLowerCase(),
      data.service,
      data.brief,
    ])
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "This enquiry was just submitted. Please wait a moment before sending again.",
      },
      { status: 409 },
    );
  }

  try {
    await sendProjectDiscussionEmail(data);
    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your project enquiry has been sent to our team, and we will respond to your email shortly.",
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
        error: "An unexpected error occurred while sending your enquiry. Please try again later.",
      },
      { status: 500 },
    );
  }
}
