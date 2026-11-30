import { z } from "zod";

export const PROJECT_STAGES = [
  "Idea",
  "Concept",
  "Prototype",
  "Pre-production",
  "Existing product",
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
    .max(160, "Company / Organisation name is too long.")
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  contactNumber: z
    .string()
    .trim()
    .max(40, "Contact number is too long.")
    .regex(
      /^[+\d\s\-()]*$/,
      "Contact number may only contain digits, spaces, +, -, and parentheses."
    )
    .optional()
    .default(""),
  serviceRequired: z
    .string()
    .trim()
    .min(1, "Please select the service you require.")
    .max(140),
projectStage: z.enum(PROJECT_STAGES, {
  error: "Please select your current project stage.",
}),
  projectDescription: z
    .string()
    .trim()
    .min(
      20,
      "Please share at least 20 characters describing your hardware project."
    )
    .max(5000, "Project description must be under 5,000 characters."),
  expectedRequirements: z
    .string()
    .trim()
    .max(3000, "Expected requirements must be under 3,000 characters.")
    .optional()
    .default(""),
  // Honeypot field — must stay empty for human submissions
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
