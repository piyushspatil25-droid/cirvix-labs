"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertTriangle,
  Paperclip,
  X,
  Loader2,
  ChevronDown,
} from "lucide-react";
import {
  ENQUIRY_TYPES,
  BUDGET_RANGES,
  MAX_ATTACHMENT_BYTES,
  validateAttachmentFile,
} from "@/lib/contactSchema";
import { ActionButton } from "./ActionButton";

type FieldErrors = Partial<Record<string, string>>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const validInitialType = (ENQUIRY_TYPES as readonly string[]).includes(
    initialService
  )
    ? initialService
    : "";

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [enquiryType, setEnquiryType] = useState(validInitialType);
  const [projectDescription, setProjectDescription] = useState("");
  const [estimatedQuantity, setEstimatedQuantity] = useState("");
  const [targetTimeline, setTargetTimeline] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [ndaRequested, setNdaRequested] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [attachment, setAttachment] = useState<File | null>(null);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setAttachment(null);
      return;
    }

    const fileError = validateAttachmentFile(file);
    if (fileError) {
      setFieldErrors((prev) => ({ ...prev, attachment: fileError }));
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.attachment;
      return next;
    });
    setAttachment(file);
  }

  function validateClient(): FieldErrors {
    const errors: FieldErrors = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid business email address.";
    }
    if (!enquiryType) {
      errors.enquiryType = "Please select an enquiry type.";
    }
    if (projectDescription.trim().length < 20) {
      errors.projectDescription =
        "Please provide at least 20 characters describing your project.";
    }
    if (!consentAccepted) {
      errors.consentAccepted =
        "Please confirm consent so we can review and respond to your enquiry.";
    }
    if (attachment) {
      const fileError = validateAttachmentFile(attachment);
      if (fileError) errors.attachment = fileError;
    }
    return errors;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;

    setServerMessage("");

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setServerMessage("Please correct the highlighted fields below.");
      return;
    }

    submittingRef.current = true;
    setFieldErrors({});
    setStatus("submitting");

    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("company", company.trim());
      formData.append("email", email.trim());
      formData.append("phoneNumber", phoneNumber.trim());
      formData.append("enquiryType", enquiryType);
      formData.append("projectDescription", projectDescription.trim());
      formData.append("estimatedQuantity", estimatedQuantity.trim());
      formData.append("targetTimeline", targetTimeline.trim());
      formData.append("budgetRange", budgetRange);
      formData.append("ndaRequested", String(ndaRequested));
      formData.append("consentAccepted", String(consentAccepted));
      formData.append("website", website);
      if (attachment) {
        formData.append("attachment", attachment);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data.error ||
            "Unable to deliver your enquiry right now. Please email sales@cirvixlabs.in."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message || "Your project enquiry has been delivered."
      );
      setFullName("");
      setCompany("");
      setEmail("");
      setPhoneNumber("");
      setEnquiryType("");
      setProjectDescription("");
      setEstimatedQuantity("");
      setTargetTimeline("");
      setBudgetRange("");
      setNdaRequested(false);
      setConsentAccepted(false);
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while submitting enquiry. Please check your connection or email sales@cirvixlabs.in."
      );
    } finally {
      submittingRef.current = false;
    }
  }

  const inputBase =
    "mt-2 block h-[46px] w-full rounded-[3px] border bg-[#0B0E10] px-4 py-2.5 text-sm text-[#F3F4F2] placeholder:text-[#768087] transition-colors focus:border-[#C87945] focus:outline-none";

  const textareaBase =
    "mt-2 block w-full rounded-[3px] border bg-[#0B0E10] px-4 py-3 text-sm text-[#F3F4F2] placeholder:text-[#768087] transition-colors focus:border-[#C87945] focus:outline-none";

  const fieldBorder = (name: string) =>
    fieldErrors[name] ? "border-red-500/80" : "border-[#22292E]";

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[4px] border border-[#C87945]/50 bg-[#171C20] p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-[3px] bg-[#C87945]/15 text-[#C87945]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <p className="tech-label mt-6 text-[#C87945]">ENQUIRY DELIVERED</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#F3F4F2] sm:text-3xl">
          Request Received.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A8B0B5] sm:text-base">
          {serverMessage}
        </p>
        <div className="mt-8">
          <ActionButton
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setStatus("idle");
              setServerMessage("");
            }}
          >
            Submit Another Enquiry
          </ActionButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[4px] border border-[#22292E] bg-[#171C20] p-6 sm:p-9"
    >
      <div className="border-b border-[#22292E] pb-5">
        <p className="tech-label text-[11px] text-[#C87945]">
          REQUEST A QUOTE / PROJECT ENQUIRY
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#F3F4F2]">
          Share Your Engineering Requirements
        </h2>
      </div>

      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[3px] border border-red-500/45 bg-red-500/10 p-4 text-sm text-red-200"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* 1. Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Full Name <span className="text-[#C87945]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`${inputBase} ${fieldBorder("fullName")}`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        {/* 2. Company / Organisation */}
        <div>
          <label
            htmlFor="company"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Company / Organisation
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company, startup, or research lab"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={`${inputBase} ${fieldBorder("company")}`}
          />
        </div>

        {/* 3. Business Email */}
        <div>
          <label
            htmlFor="email"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Business Email <span className="text-[#C87945]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={`${inputBase} ${fieldBorder("email")}`}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
          )}
        </div>

        {/* 4. Phone Number */}
        <div>
          <label
            htmlFor="phoneNumber"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Phone Number
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            aria-invalid={Boolean(fieldErrors.phoneNumber)}
            className={`${inputBase} ${fieldBorder("phoneNumber")}`}
          />
          {fieldErrors.phoneNumber && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.phoneNumber}
            </p>
          )}
        </div>

        {/* 5. Enquiry Type */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiryType"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Enquiry Type <span className="text-[#C87945]">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="enquiryType"
              name="enquiryType"
              required
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value)}
              aria-invalid={Boolean(fieldErrors.enquiryType)}
              className={`block h-[46px] w-full appearance-none rounded-[3px] border bg-[#0B0E10] py-2.5 pr-10 pl-4 text-sm text-[#F3F4F2] transition-colors focus:border-[#C87945] focus:outline-none ${fieldBorder(
                "enquiryType"
              )}`}
            >
              <option value="" disabled>
                Select enquiry type
              </option>
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#A8B0B5]"
              aria-hidden="true"
            />
          </div>
          {fieldErrors.enquiryType && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.enquiryType}
            </p>
          )}
        </div>
      </div>

      {/* 6. Project Description */}
      <div className="mt-5">
        <label
          htmlFor="projectDescription"
          className="tech-label text-[11px] text-[#A8B0B5]"
        >
          Project Description <span className="text-[#C87945]">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={5}
          required
          placeholder="Describe what you are building, key technical requirements, interfaces, or where engineering support is needed..."
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          aria-invalid={Boolean(fieldErrors.projectDescription)}
          className={`${textareaBase} min-h-[130px] resize-y ${fieldBorder(
            "projectDescription"
          )}`}
        />
        {fieldErrors.projectDescription && (
          <p className="mt-1.5 text-xs text-red-400">
            {fieldErrors.projectDescription}
          </p>
        )}
      </div>

      {/* 7. Estimated Quantity | 8. Target Timeline | 9. Budget Range */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="estimatedQuantity"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Estimated Quantity
          </label>
          <input
            id="estimatedQuantity"
            name="estimatedQuantity"
            type="text"
            placeholder="e.g. 5 prototypes / 100 units"
            value={estimatedQuantity}
            onChange={(e) => setEstimatedQuantity(e.target.value)}
            className={`${inputBase} ${fieldBorder("estimatedQuantity")}`}
          />
        </div>

        <div>
          <label
            htmlFor="targetTimeline"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Target Timeline
          </label>
          <input
            id="targetTimeline"
            name="targetTimeline"
            type="text"
            placeholder="e.g. 6–8 weeks / Q2"
            value={targetTimeline}
            onChange={(e) => setTargetTimeline(e.target.value)}
            className={`${inputBase} ${fieldBorder("targetTimeline")}`}
          />
        </div>

        <div>
          <label
            htmlFor="budgetRange"
            className="tech-label text-[11px] text-[#A8B0B5]"
          >
            Budget Range
          </label>
          <div className="relative mt-2">
            <select
              id="budgetRange"
              name="budgetRange"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className={`block h-[46px] w-full appearance-none rounded-[3px] border bg-[#0B0E10] py-2.5 pr-10 pl-4 text-sm text-[#F3F4F2] transition-colors focus:border-[#C87945] focus:outline-none ${fieldBorder(
                "budgetRange"
              )}`}
            >
              <option value="">Select range (optional)</option>
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#A8B0B5]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* 10. File Upload */}
      <div className="mt-5">
        <label
          htmlFor="attachment"
          className="tech-label text-[11px] text-[#A8B0B5]"
        >
          File Upload (Optional — PDF, ZIP, PNG, JPG, WEBP · Max{" "}
          {MAX_ATTACHMENT_BYTES / (1024 * 1024)} MB)
        </label>
        <div
          className={`mt-2 flex flex-col gap-3 rounded-[3px] border border-dashed bg-[#0B0E10] p-4 sm:flex-row sm:items-center sm:justify-between ${fieldBorder(
            "attachment"
          )}`}
        >
          <div className="flex items-center gap-3 text-sm text-[#A8B0B5]">
            <Paperclip className="h-4 w-4 shrink-0 text-[#C87945]" />
            {attachment ? (
              <span className="truncate text-[#F3F4F2]">
                {attachment.name}{" "}
                <span className="text-xs text-[#768087]">
                  ({(attachment.size / (1024 * 1024)).toFixed(2)} MB)
                </span>
              </span>
            ) : (
              <span>Attach block diagram, requirement sheet, or reference files</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              id="attachment"
              name="attachment"
              type="file"
              accept=".pdf,.zip,.png,.jpg,.jpeg,.webp"
              onChange={handleFileChange}
              className="sr-only"
            />
            <label
              htmlFor="attachment"
              className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[3px] border border-[#22292E] bg-[#171C20] px-3.5 text-xs font-medium uppercase tracking-[0.12em] text-[#F3F4F2] transition-colors hover:border-[#C87945]"
            >
              {attachment ? "Replace File" : "Select File"}
            </label>
            {attachment && (
              <button
                type="button"
                aria-label="Remove attached file"
                onClick={() => {
                  setAttachment(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[3px] border border-[#22292E] bg-[#171C20] text-[#A8B0B5] hover:border-red-500/60 hover:text-red-400"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
        {fieldErrors.attachment && (
          <p className="mt-1.5 text-xs text-red-400">
            {fieldErrors.attachment}
          </p>
        )}
      </div>

      {/* 11. NDA Request + 12. Consent Checkbox */}
      <div className="mt-6 space-y-3.5 border-t border-[#22292E] pt-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-[#A8B0B5]">
          <input
            type="checkbox"
            name="ndaRequested"
            checked={ndaRequested}
            onChange={(e) => setNdaRequested(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#C87945]"
          />
          <span>
            <strong className="font-medium text-[#F3F4F2]">
              Request Mutual NDA
            </strong>{" "}
            — I would like to execute a Non-Disclosure Agreement before sharing
            confidential schematics or technical documentation.
          </span>
        </label>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-[#A8B0B5]">
            <input
              type="checkbox"
              name="consentAccepted"
              required
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              aria-invalid={Boolean(fieldErrors.consentAccepted)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#C87945]"
            />
            <span>
              I consent to Cirvix Labs processing the information submitted in
              this form to evaluate and respond to my enquiry in accordance with
              the{" "}
              <Link
                href="/privacy"
                className="text-[#C87945] underline underline-offset-4 hover:text-[#F3F4F2]"
              >
                Privacy Policy
              </Link>
              . <span className="text-[#C87945]">*</span>
            </span>
          </label>
          {fieldErrors.consentAccepted && (
            <p className="mt-1.5 pl-7 text-xs text-red-400">
              {fieldErrors.consentAccepted}
            </p>
          )}
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#22292E] pt-6">
        <p className="text-xs text-[#768087]">
          Enquiries are routed to{" "}
          <span className="text-[#A8B0B5]">sales@cirvixlabs.in</span>.
        </p>

        <ActionButton
          type="submit"
          variant="primary"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Submitting...
            </span>
          ) : (
            "Submit Enquiry"
          )}
        </ActionButton>
      </div>
    </form>
  );
}
