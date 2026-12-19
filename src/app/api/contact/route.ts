import { NextRequest, NextResponse } from "next/server";
import {
  contactFormSchema,
  sanitizeText,
  validateAttachmentFile,
} from "@/lib/contactSchema";
import { checkRateLimit } from "@/lib/rateLimit";
import { sendEnquiryEmail, type MailAttachment } from "@/lib/mailer";

export const runtime = "nodejs";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limiting
    const ip = getClientIp(req);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many enquiries submitted recently. Please try again in ${Math.ceil(
            rate.retryAfterSeconds / 60
          )} minutes, or email sales@cirvixlabs.in directly.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    // 2. Parse multipart/form-data
    const formData = await req.formData();

    // Silent anti-spam trap if honeypot was filled
    const honeypot = String(formData.get("website") || "");
    if (honeypot.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Enquiry received.",
      });
    }

    const rawPayload = {
      fullName: sanitizeText(String(formData.get("fullName") || "")),
      company: sanitizeText(String(formData.get("company") || "")),
      email: sanitizeText(String(formData.get("email") || "")),
      phoneNumber: sanitizeText(String(formData.get("phoneNumber") || "")),
      enquiryType: sanitizeText(String(formData.get("enquiryType") || "")),
      projectDescription: sanitizeText(
        String(formData.get("projectDescription") || "")
      ),
      estimatedQuantity: sanitizeText(
        String(formData.get("estimatedQuantity") || "")
      ),
      targetTimeline: sanitizeText(
        String(formData.get("targetTimeline") || "")
      ),
      budgetRange: sanitizeText(String(formData.get("budgetRange") || "")),
      ndaRequested: formData.get("ndaRequested") === "true",
      consentAccepted: formData.get("consentAccepted") === "true",
      website: "",
    };

    // 3. Validate with Zod
    const parsed = contactFormSchema.safeParse(rawPayload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // 4. Validate optional attachment (<= 10 MB, PDF/ZIP/PNG/JPG/WEBP)
    let attachment: MailAttachment | undefined;
    const maybeFile = formData.get("attachment");
    if (maybeFile instanceof File && maybeFile.size > 0) {
      const fileError = validateAttachmentFile(maybeFile);
      if (fileError) {
        return NextResponse.json(
          {
            ok: false,
            error: fileError,
            fieldErrors: { attachment: fileError },
          },
          { status: 400 }
        );
      }

      const arrayBuffer = await maybeFile.arrayBuffer();
      const safeFilename = maybeFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      attachment = {
        filename: safeFilename,
        content: Buffer.from(arrayBuffer),
        contentType: maybeFile.type || "application/octet-stream",
      };
    }

    // 5. Deliver email — NEVER simulate success if delivery did not happen
    const delivery = await sendEnquiryEmail(parsed.data, attachment);

    if (!delivery.delivered) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery is not configured in this environment. Please send your enquiry directly to sales@cirvixlabs.in or WhatsApp +91 95610 14589.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your enquiry has been delivered to our engineering sales team. We will review your requirements and respond shortly.",
      provider: delivery.provider,
    });
  } catch (err) {
    console.error("[Cirvix Labs Contact API] Delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not deliver your enquiry right now. Please email sales@cirvixlabs.in or contact us on WhatsApp (+91 95610 14589).",
      },
      { status: 500 }
    );
  }
}
