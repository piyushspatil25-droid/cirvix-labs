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
  return req.headers.get("x-real-ip") || "unknown";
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
          )} minutes.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    // 2. Parse multipart/form-data
    const formData = await req.formData();

    // Silent spam trap if honeypot was filled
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
      contactNumber: sanitizeText(String(formData.get("contactNumber") || "")),
      serviceRequired: sanitizeText(
        String(formData.get("serviceRequired") || "")
      ),
      projectStage: sanitizeText(String(formData.get("projectStage") || "")),
      projectDescription: sanitizeText(
        String(formData.get("projectDescription") || "")
      ),
      expectedRequirements: sanitizeText(
        String(formData.get("expectedRequirements") || "")
      ),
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

    // 4. Optional file attachment validation (max 10 MB, PDF/ZIP/image only)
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

    // 5. Deliver email via Cloudflare native send_email (or Resend fallback)
    const delivery = await sendEnquiryEmail(parsed.data, attachment);

    return NextResponse.json({
      ok: true,
      message:
        delivery.provider === "dev-log"
          ? "Your project enquiry has been validated and logged locally (live email delivery runs automatically on Cloudflare Workers)."
          : "Thank you. Your project enquiry has been received by the Cirvix Labs engineering desk.",
      provider: delivery.provider,
    });
  } catch (err) {
    console.error("[Cirvix Labs Contact API] Error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not process your enquiry right now. Please email us directly or try again shortly.",
      },
      { status: 500 }
    );
  }
}
