import type { ContactFormInput } from "./contactSchema";

export interface MailAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface DeliveryResult {
  provider: "resend" | "dev-log";
  delivered: boolean;
}

function buildPlainTextBody(
  data: ContactFormInput,
  attachmentName?: string
): string {
  return [
    "NEW PROJECT ENQUIRY — CIRVIX LABS",
    "==========================================",
    `Full Name:             ${data.fullName}`,
    `Company/Organisation:  ${data.company || "Not provided"}`,
    `Email:                 ${data.email}`,
    `Contact Number:        ${data.contactNumber || "Not provided"}`,
    `Service Required:      ${data.serviceRequired}`,
    `Current Project Stage: ${data.projectStage}`,
    `Attachment:            ${attachmentName || "None"}`,
    "",
    "PROJECT DESCRIPTION",
    "------------------------------------------",
    data.projectDescription,
    "",
    "EXPECTED REQUIREMENTS",
    "------------------------------------------",
    data.expectedRequirements || "Not provided",
  ].join("\n");
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildHtmlBody(
  data: ContactFormInput,
  attachmentName?: string
): string {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px 12px;border:1px solid #292E35;color:#A1A7B0;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;">${label}</td><td style="padding:8px 12px;border:1px solid #292E35;color:#F5F5F5;font-size:14px;">${escapeHtml(
      value
    )}</td></tr>`;

  return `
    <div style="background:#0B0D10;color:#F5F5F5;padding:24px;font-family:Inter,Arial,sans-serif;">
      <h2 style="margin:0 0 16px;color:#FF873D;letter-spacing:0.05em;">CIRVIX LABS — NEW PROJECT ENQUIRY</h2>
      <table style="width:100%;border-collapse:collapse;background:#14181E;">
        ${row("Full Name", data.fullName)}
        ${row("Company / Organisation", data.company || "Not provided")}
        ${row("Email", data.email)}
        ${row("Contact Number", data.contactNumber || "Not provided")}
        ${row("Service Required", data.serviceRequired)}
        ${row("Current Stage", data.projectStage)}
        ${row("Attachment", attachmentName || "None")}
      </table>
      <h3 style="margin:20px 0 8px;color:#F5F5F5;font-size:14px;text-transform:uppercase;letter-spacing:0.08em;">Project Description</h3>
      <p style="margin:0;padding:12px;background:#14181E;border:1px solid #292E35;white-space:pre-wrap;color:#A1A7B0;font-size:14px;">${escapeHtml(
        data.projectDescription
      )}</p>
      <h3 style="margin:20px 0 8px;color:#F5F5F5;font-size:14px;text-transform:uppercase;letter-spacing:0.08em;">Expected Requirements</h3>
      <p style="margin:0;padding:12px;background:#14181E;border:1px solid #292E35;white-space:pre-wrap;color:#A1A7B0;font-size:14px;">${escapeHtml(
        data.expectedRequirements || "Not provided"
      )}</p>
    </div>
  `;
}

/**
 * Sends project enquiry emails via the Resend HTTP API using standard fetch().
 * Workers-compatible (no raw TCP/SMTP sockets required).
 */
export async function sendEnquiryEmail(
  data: ContactFormInput,
  attachment?: MailAttachment
): Promise<DeliveryResult> {
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "noreply@cirvixlabs.in";
  const toEmail =
    process.env.CONTACT_TO_EMAIL || "contact@cirvixlabs.in";
  const subject = `[Project Enquiry] ${data.serviceRequired} — ${data.fullName}`;
  const text = buildPlainTextBody(data, attachment?.filename);
  const html = buildHtmlBody(data, attachment?.filename);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info(
      "[Cirvix Labs Contact API] RESEND_API_KEY is not configured. Logging enquiry:\n",
      text
    );
    return { provider: "dev-log", delivered: false };
  }

  const payload: Record<string, unknown> = {
    from: fromEmail,
    to: [toEmail],
    reply_to: data.email,
    subject,
    text,
    html,
  };

  if (attachment) {
    payload.attachments = [
      {
        filename: attachment.filename,
        content: attachment.content.toString("base64"),
      },
    ];
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errorText}`);
  }

  return { provider: "resend", delivered: true };
}
