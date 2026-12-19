import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { ContactFormInput } from "./contactSchema";

export interface MailAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface DeliveryResult {
  provider: "cloudflare-email" | "resend" | "none";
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
    "NEW ENGINEERING / RFQ ENQUIRY — CIRVIX LABS",
    "==================================================",
    "Target Inbox:          sales@cirvixlabs.in",
    `Full Name:             ${data.fullName}`,
    `Company/Organisation:  ${data.company || "Not provided"}`,
    `Business Email:        ${data.email}`,
    `Phone Number:          ${data.phoneNumber || "Not provided"}`,
    `Enquiry Type:          ${data.enquiryType}`,
    `Estimated Quantity:    ${data.estimatedQuantity || "Not specified"}`,
    `Target Timeline:       ${data.targetTimeline || "Not specified"}`,
    `Budget Range:          ${data.budgetRange || "Not specified"}`,
    `NDA Requested:         ${data.ndaRequested ? "Yes — Mutual NDA requested" : "No"}`,
    `Consent Confirmed:     ${data.consentAccepted ? "Yes" : "No"}`,
    `File Attachment:       ${attachmentName || "None"}`,
    "",
    "PROJECT DESCRIPTION",
    "--------------------------------------------------",
    data.projectDescription,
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
    `<tr><td style="padding:8px 12px;border:1px solid #22292E;color:#A8B0B5;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;">${label}</td><td style="padding:8px 12px;border:1px solid #22292E;color:#F3F4F2;font-size:14px;">${escapeHtml(
      value
    )}</td></tr>`;

  return `
    <div style="background:#0B0E10;color:#F3F4F2;padding:24px;font-family:Inter,Arial,sans-serif;">
      <h2 style="margin:0 0 6px;color:#C87945;letter-spacing:0.04em;">CIRVIX LABS — NEW RFQ / PROJECT ENQUIRY</h2>
      <p style="margin:0 0 18px;color:#A8B0B5;font-size:12px;">Routed for sales@cirvixlabs.in</p>
      <table style="width:100%;border-collapse:collapse;background:#171C20;">
        ${row("Full Name", data.fullName)}
        ${row("Company / Organisation", data.company || "Not provided")}
        ${row("Business Email", data.email)}
        ${row("Phone Number", data.phoneNumber || "Not provided")}
        ${row("Enquiry Type", data.enquiryType)}
        ${row("Estimated Quantity", data.estimatedQuantity || "Not specified")}
        ${row("Target Timeline", data.targetTimeline || "Not specified")}
        ${row("Budget Range", data.budgetRange || "Not specified")}
        ${row("NDA Requested", data.ndaRequested ? "Yes — Mutual NDA requested" : "No")}
        ${row("Consent Confirmed", data.consentAccepted ? "Yes" : "No")}
        ${row("Attachment", attachmentName || "None")}
      </table>
      <h3 style="margin:20px 0 8px;color:#F3F4F2;font-size:13px;text-transform:uppercase;letter-spacing:0.08em;">Project Description</h3>
      <p style="margin:0;padding:12px;background:#171C20;border:1px solid #22292E;white-space:pre-wrap;color:#A8B0B5;font-size:14px;">${escapeHtml(
        data.projectDescription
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
    "X-Cirvix-Target-Mailbox: sales@cirvixlabs.in",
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
 * Server-side email delivery:
 * 1. Resend HTTP API (direct to sales@cirvixlabs.in when RESEND_API_KEY is configured).
 * 2. Cloudflare Workers native `send_email` binding (`CONTACT_EMAIL`) for verified Email Routing delivery.
 * Never fabricates a delivered=true result when neither backend is configured.
 */
export async function sendEnquiryEmail(
  data: ContactFormInput,
  attachment?: MailAttachment
): Promise<DeliveryResult> {
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "noreply@cirvixlabs.in";
  const salesEmail = process.env.CONTACT_TO_EMAIL || "sales@cirvixlabs.in";
  const subject = `[RFQ — ${data.enquiryType}] ${data.fullName}${
    data.company ? ` (${data.company})` : ""
  }`;
  const text = buildPlainTextBody(data, attachment?.filename);
  const html = buildHtmlBody(data, attachment?.filename);

  // 1. Prefer Resend HTTP API when configured (delivers directly to sales@cirvixlabs.in)
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const payload: Record<string, unknown> = {
      from: fromEmail,
      to: [salesEmail],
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

  // 2. Cloudflare Workers native send_email binding (only when running inside Workers runtime)
  const isWorkersRuntime =
    typeof (globalThis as Record<symbol, unknown>)[
      Symbol.for("__cloudflare-context__")
    ] !== "undefined" ||
    (typeof navigator !== "undefined" &&
      navigator.userAgent === "Cloudflare-Workers");

  if (isWorkersRuntime) {
    let contactEmailBinding: CloudflareSendEmailBinding | undefined;
    let cfFrom = fromEmail;
    let cfDestination = "piyushspatil25@gmail.com";

    try {
      const ctx = await getCloudflareContext({ async: true });
      const env = ctx?.env as
        | (Record<string, unknown> & {
            CONTACT_EMAIL?: CloudflareSendEmailBinding;
            CONTACT_FROM_EMAIL?: string;
            CONTACT_ROUTING_DESTINATION?: string;
            CONTACT_TO_EMAIL?: string;
          })
        | undefined;

      if (env?.CONTACT_EMAIL && typeof env.CONTACT_EMAIL.send === "function") {
        contactEmailBinding = env.CONTACT_EMAIL;
        cfFrom = env.CONTACT_FROM_EMAIL || fromEmail;
        cfDestination =
          env.CONTACT_ROUTING_DESTINATION ||
          env.CONTACT_TO_EMAIL ||
          "piyushspatil25@gmail.com";
      }
    } catch {
      contactEmailBinding = undefined;
    }

    if (contactEmailBinding) {
      const rawMime = buildRawMimeMessage({
        from: cfFrom,
        to: cfDestination,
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

      const message = new EmailMessage(cfFrom, cfDestination, rawMime);
      await contactEmailBinding.send(message);
      return { provider: "cloudflare-email", delivered: true };
    }
  }

  // No active email delivery transport available — report truthfully
  console.warn(
    "[Cirvix Labs Contact API] No email transport configured in this environment. Enquiry was not delivered."
  );
  return { provider: "none", delivered: false };
}
