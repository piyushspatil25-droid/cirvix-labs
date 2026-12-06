import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { ContactFormInput } from "./contactSchema";

export interface MailAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface DeliveryResult {
  provider: "cloudflare-email" | "resend" | "dev-log";
  delivered: boolean;
}

interface CloudflareSendEmailBinding {
  send(message: unknown): Promise<void>;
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
  ].join("\r\n");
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
  `.trim();
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function wrapBase64(b64: string): string {
  return b64.replace(/.{1,76}/g, "$&\r\n").trimEnd();
}

/**
 * Builds an RFC 5322 / MIME compliant raw email message with plain text,
 * HTML alternative, Reply-To header, and optional base64 attachment.
 */
function buildRawMimeMessage(params: {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  attachment?: MailAttachment;
}): string {
  const randomId = `${Date.now()}.${Math.random().toString(36).slice(2, 10)}`;
  const mixedBoundary = `----=_CirvixMixed_${randomId}`;
  const altBoundary = `----=_CirvixAlt_${randomId}`;
  const encodedSubject = `=?UTF-8?B?${Buffer.from(
    sanitizeHeaderValue(params.subject),
    "utf8"
  ).toString("base64")}?=`;

  const headers = [
    `From: Cirvix Labs <${sanitizeHeaderValue(params.from)}>`,
    `To: <${sanitizeHeaderValue(params.to)}>`,
    `Reply-To: <${sanitizeHeaderValue(params.replyTo)}>`,
    `Subject: ${encodedSubject}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${randomId}@cirvixlabs.in>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${mixedBoundary}"`,
  ];

  const textPart = [
    `--${altBoundary}`,
    'Content-Type: text/plain; charset="utf-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrapBase64(Buffer.from(params.text, "utf8").toString("base64")),
  ].join("\r\n");

  const htmlPart = [
    `--${altBoundary}`,
    'Content-Type: text/html; charset="utf-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrapBase64(Buffer.from(params.html, "utf8").toString("base64")),
  ].join("\r\n");

  const parts: string[] = [
    [
      `--${mixedBoundary}`,
      `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
      "",
      textPart,
      htmlPart,
      `--${altBoundary}--`,
    ].join("\r\n"),
  ];

  if (params.attachment) {
    const safeFilename = params.attachment.filename.replace(/["\\\r\n]/g, "_");
    parts.push(
      [
        `--${mixedBoundary}`,
        `Content-Type: ${sanitizeHeaderValue(params.attachment.contentType)}; name="${safeFilename}"`,
        `Content-Disposition: attachment; filename="${safeFilename}"`,
        "Content-Transfer-Encoding: base64",
        "",
        wrapBase64(params.attachment.content.toString("base64")),
      ].join("\r\n")
    );
  }

  return `${headers.join("\r\n")}\r\n\r\n${parts.join("\r\n")}\r\n--${mixedBoundary}--\r\n`;
}

/**
 * Sends project enquiry emails using:
 * 1. Cloudflare Workers native `send_email` binding (`CONTACT_EMAIL`) in production.
 * 2. Optional Resend HTTP API fallback if `RESEND_API_KEY` is configured.
 * 3. Clean console log fallback during local `next dev`.
 */
export async function sendEnquiryEmail(
  data: ContactFormInput,
  attachment?: MailAttachment
): Promise<DeliveryResult> {
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "noreply@cirvixlabs.in";
  const toEmail =
    process.env.CONTACT_TO_EMAIL || "piyushspatil25@gmail.com";
  const subject = `[Project Enquiry] ${data.serviceRequired} — ${data.fullName}`;
  const text = buildPlainTextBody(data, attachment?.filename);
  const html = buildHtmlBody(data, attachment?.filename);

  // 1. Cloudflare Workers native send_email binding
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as
      | (Record<string, unknown> & {
          CONTACT_EMAIL?: CloudflareSendEmailBinding;
          CONTACT_FROM_EMAIL?: string;
          CONTACT_TO_EMAIL?: string;
        })
      | undefined;

    if (env?.CONTACT_EMAIL && typeof env.CONTACT_EMAIL.send === "function") {
      const cfFrom = env.CONTACT_FROM_EMAIL || fromEmail;
      const cfTo = env.CONTACT_TO_EMAIL || toEmail;
      const rawMime = buildRawMimeMessage({
        from: cfFrom,
        to: cfTo,
        replyTo: data.email,
        subject,
        text,
        html,
        attachment,
      });

      const emailModuleId = "cloudflare:email";
      const { EmailMessage } = (await import(
        /* webpackIgnore: true */ emailModuleId
      )) as {
        EmailMessage: new (
          from: string,
          to: string,
          raw: string | ReadableStream<Uint8Array>
        ) => unknown;
      };

      const message = new EmailMessage(cfFrom, cfTo, rawMime);
      await env.CONTACT_EMAIL.send(message);
      return { provider: "cloudflare-email", delivered: true };
    }
  } catch (cfError) {
    // Only rethrow if we actually had the Cloudflare binding and send() failed
    const msg = cfError instanceof Error ? cfError.message : String(cfError);
    if (!msg.includes("getCloudflareContext") && !msg.includes("cloudflare:email")) {
      throw cfError;
    }
  }

  // 2. Optional Resend HTTP API fallback
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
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

  // 3. Local dev fallback
  console.info(
    "[Cirvix Labs Contact API] Local dev mode (Cloudflare send_email runs on Workers). Logging enquiry:\n",
    text
  );
  return { provider: "dev-log", delivered: false };
}
