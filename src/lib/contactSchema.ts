import { z } from "zod";

export const ENQUIRY_TYPES = [
  "PCB Design",
  "Embedded Systems",
  "Electronics & Control Systems",
  "Product Development",
  "Prototyping & Testing",
  "Manufacturing Solutions",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Not yet defined",
  "Under ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000 – ₹15,00,000",
  "Above ₹15,00,000",
] as const;

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_ATTACHMENT_MIME_TYPES = new Set([
  "application/pdf",
  "application/zip",
  "application/x-zip-compressed",
  "multipart/x-zip",
  "image/png",
  "image/jpeg",
  "image/webp",
]);

export const ALLOWED_ATTACHMENT_EXTENSIONS = new Set([
  ".pdf",
  ".zip",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
]);

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name is too long."),
  company: z
    .string()
    .trim()
    .max(160, "Company / organisation name is too long.")
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(180, "Email address is too long."),
  phoneNumber: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .regex(
      /^[+\d\s\-()]*$/,
      "Phone number may only contain digits, spaces, +, -, and parentheses."
    )
    .optional()
    .default(""),
  enquiryType: z.enum(ENQUIRY_TYPES, {
    message: "Please select an enquiry type.",
  }),
  projectDescription: z
    .string()
    .trim()
    .min(
      20,
      "Please share at least 20 characters describing your engineering requirement."
    )
    .max(5000, "Project description must be under 5,000 characters."),
  estimatedQuantity: z
    .string()
    .trim()
    .max(120, "Estimated quantity is too long.")
    .optional()
    .default(""),
  targetTimeline: z
    .string()
    .trim()
    .max(120, "Target timeline is too long.")
    .optional()
    .default(""),
  budgetRange: z
    .string()
    .trim()
    .max(120, "Budget range is too long.")
    .optional()
    .default(""),
  ndaRequested: z.boolean().optional().default(false),
  consentAccepted: z.literal(true, {
    message:
      "Please confirm consent so Cirvix Labs can process your enquiry details.",
  }),
  // Hidden honeypot anti-spam field — must remain empty
  website: z.string().max(0).optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export function validateAttachmentFile(file: File): string | null {
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return "Attachment exceeds the 10 MB maximum file size.";
  }

  const extMatch = file.name.toLowerCase().match(/\.[^.]+$/);
  const ext = extMatch ? extMatch[0] : "";

  if (!ALLOWED_ATTACHMENT_EXTENSIONS.has(ext)) {
    return "Unsupported file type. Allowed formats: PDF, ZIP, PNG, JPG, WEBP.";
  }

  if (file.type && !ALLOWED_ATTACHMENT_MIME_TYPES.has(file.type)) {
    return "Unsupported MIME type. Please upload a PDF, ZIP, or image file.";
  }

  return null;
}

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}
