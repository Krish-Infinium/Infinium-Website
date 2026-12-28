import nodemailer from "nodemailer";
import {
  escapeHtml,
  type GeneralInquiryPayload,
  type ProjectDiscussionPayload,
} from "./validation";
import type { CareerFormFields, VerifiedCvMetadata } from "../career/validation";

export class ContactConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContactConfigError";
  }
}

export class ContactDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContactDeliveryError";
  }
}

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromEmail: string;
  fromName: string;
  recipientEmail: string;
};

function readSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  const portRaw = process.env.SMTP_PORT?.trim() ?? "587";
  const port = Number.parseInt(portRaw, 10);
  const secure = process.env.SMTP_SECURE?.trim().toLowerCase() === "true";
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASS ?? "";
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() ?? "";
  const fromName = process.env.CONTACT_FROM_NAME?.trim() || "Infinium Solution Website";
  const recipientEmail =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || "krish.infinium@gmail.com";

  if (!host || !Number.isFinite(port) || port <= 0 || !user || !pass || !fromEmail) {
    throw new ContactConfigError(
      "Online email delivery is not configured yet because company SMTP credentials are pending. Please email info@infinium-solution.com or call +91 7874 46 4660.",
    );
  }

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromEmail,
    fromName,
    recipientEmail,
  };
}

function buildRowsHtml(rows: { label: string; value: string }[]): string {
  return rows
    .map(
      ({ label, value }) =>
        `<tr>
          <th scope="row" style="text-align:left;padding:10px 14px;border-bottom:1px solid #e2e8f0;background:#f8fafc;color:#0f172a;width:180px;font-size:13px;vertical-align:top;">${escapeHtml(label)}</th>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#1e293b;font-size:14px;white-space:pre-line;">${escapeHtml(value || "—")}</td>
        </tr>`,
    )
    .join("");
}

function buildHtmlEmail(heading: string, rows: { label: string; value: string }[]): string {
  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;">
    <div style="background:#08121e;color:#ffffff;padding:20px 24px;">
      <p style="margin:0;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#39c6d5;font-weight:700;">Infinium Solution Website</p>
      <h1 style="margin:6px 0 0;font-size:20px;font-weight:600;">${escapeHtml(heading)}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      <tbody>${buildRowsHtml(rows)}</tbody>
    </table>
    <div style="padding:14px 24px;background:#f8fafc;font-size:12px;color:#475569;">
      Sent via the Infinium Solution website contact integration. Replying to this email addresses the visitor directly via Reply-To.
    </div>
  </div>
</body>
</html>`;
}

function buildTextEmail(heading: string, rows: { label: string; value: string }[]): string {
  const lines = [heading, "=".repeat(heading.length), ""];
  for (const row of rows) {
    lines.push(`${row.label}: ${row.value || "—"}`);
  }
  return lines.join("\n");
}

async function dispatchSmtpMail(options: {
  subject: string;
  heading: string;
  replyToName: string;
  replyToEmail: string;
  rows: { label: string; value: string }[];
  to?: string;
  footerNote?: string;
  attachments?: { filename: string; content: Buffer; contentType: string }[];
}): Promise<void> {
  const config = readSmtpConfig();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  try {
    const info = await transporter.sendMail({
      from: { name: config.fromName, address: config.fromEmail },
      to: options.to ?? config.recipientEmail,
      replyTo: { name: options.replyToName, address: options.replyToEmail },
      subject: options.subject,
      text: buildTextEmail(options.heading, options.rows),
      html: buildHtmlEmail(options.heading, options.rows),
      attachments: options.attachments,
    });

    const accepted = Array.isArray(info.accepted) ? info.accepted.length : 0;
    const rejected = Array.isArray(info.rejected) ? info.rejected.length : 0;

    if (accepted === 0 || rejected > 0) {
      throw new ContactDeliveryError(
        "The mail server did not accept the message for delivery. Please try again or contact us directly.",
      );
    }
  } catch (err) {
    if (err instanceof ContactConfigError || err instanceof ContactDeliveryError) {
      throw err;
    }
    const reason = err instanceof Error ? err.name : "UnknownError";
    console.error(`[contact-smtp] Delivery failure (${reason})`);
    throw new ContactDeliveryError(
      "Unable to send your message right now due to a mail delivery error. Please try again shortly or email info@infinium-solution.com.",
    );
  }
}

export async function sendProjectDiscussionEmail(
  data: ProjectDiscussionPayload,
): Promise<void> {
  const submittedAt = new Date().toISOString();
  await dispatchSmtpMail({
    subject: "New Project Discussion Enquiry – Infinium Website",
    heading: "New Project Discussion Enquiry",
    replyToName: data.name,
    replyToEmail: data.email,
    rows: [
      { label: "Form Source", value: "Project Discussion Form" },
      { label: "Full Name", value: data.name },
      { label: "Work Email", value: data.email },
      { label: "Company", value: data.company },
      { label: "Phone Number", value: data.phone },
      { label: "Selected Service", value: data.service },
      { label: "Project Budget", value: data.budget },
      { label: "Project Brief", value: data.brief },
      { label: "Privacy Consent", value: data.consent ? "Confirmed (/privacy-policy)" : "No" },
      { label: "Submitted (UTC)", value: submittedAt },
    ],
  });
}

export async function sendGeneralInquiryEmail(
  data: GeneralInquiryPayload,
): Promise<void> {
  const submittedAt = new Date().toISOString();
  await dispatchSmtpMail({
    subject: "New General Inquiry – Infinium Website",
    heading: "New General Inquiry",
    replyToName: data.name,
    replyToEmail: data.email,
    rows: [
      { label: "Form Source", value: "General Inquiry Form" },
      { label: "Full Name", value: data.name },
      { label: "Email Address", value: data.email },
      { label: "Phone Number", value: data.phone },
      { label: "Company Name", value: data.company },
      { label: "Inquiry Type", value: data.inquiryType },
      { label: "Message / Query", value: data.message },
      { label: "Privacy Consent", value: data.consent ? "Confirmed (/privacy-policy)" : "No" },
      { label: "Submitted (UTC)", value: submittedAt },
    ],
  });
}

export async function sendCareerApplicationEmail(
  data: CareerFormFields,
  attachment: VerifiedCvMetadata & { buffer: Buffer },
): Promise<void> {
  const submittedAt = new Date().toISOString();
  const fullName = `${data.firstName} ${data.lastName}`.trim();
  const recipient =
    process.env.CAREER_RECIPIENT_EMAIL?.trim() || "info@infinium-solution.com";

  await dispatchSmtpMail({
    to: recipient,
    subject: `New Career Application – Sales Head – ${fullName}`,
    heading: "New Career Application – Sales Head",
    replyToName: fullName,
    replyToEmail: data.email,
    rows: [
      { label: "Position", value: "Sales Head" },
      { label: "First Name", value: data.firstName },
      { label: "Last Name", value: data.lastName },
      { label: "Email Address", value: data.email },
      { label: "Phone Number", value: data.phone },
      { label: "City", value: data.city },
      { label: "Years of Experience", value: data.yearsExperience },
      { label: "Current Company", value: data.currentCompany },
      { label: "Current CTC (LPA)", value: data.currentCtc },
      { label: "Expected CTC (LPA)", value: data.expectedCtc },
      { label: "Notice Period (Days)", value: data.noticePeriod },
      {
        label: "Attached CV",
        value: `${attachment.safeFilename} (${(attachment.buffer.byteLength / 1024).toFixed(1)} KB)`,
      },
      { label: "Submitted (UTC)", value: submittedAt },
    ],
    attachments: [
      {
        filename: attachment.safeFilename,
        content: attachment.buffer,
        contentType: attachment.mimeType,
      },
    ],
  });
}
