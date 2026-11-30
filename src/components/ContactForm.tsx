"use client";

import React, { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertTriangle,
  Paperclip,
  X,
  Loader2,
} from "lucide-react";
import { servicesData } from "@/data/services";
import {
  PROJECT_STAGES,
  MAX_ATTACHMENT_BYTES,
  validateAttachmentFile,
} from "@/lib/contactSchema";
import { ActionButton } from "./ActionButton";

const serviceOptions = [
  ...servicesData.map((s) => s.title),
  "Full Hardware Product Development",
  "Other Engineering Requirement",
];

type FieldErrors = Partial<Record<string, string>>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const validInitialService = serviceOptions.includes(initialService)
    ? initialService
    : "";

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [serviceRequired, setServiceRequired] = useState(validInitialService);
  const [projectStage, setProjectStage] = useState<string>("");
  const [projectDescription, setProjectDescription] = useState("");
  const [expectedRequirements, setExpectedRequirements] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [attachment, setAttachment] = useState<File | null>(null);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      errors.email = "Please enter a valid email address.";
    }
    if (!serviceRequired) {
      errors.serviceRequired = "Please select a service.";
    }
    if (!projectStage) {
      errors.projectStage = "Please select your current project stage.";
    }
    if (projectDescription.trim().length < 20) {
      errors.projectDescription =
        "Please provide at least 20 characters describing your project.";
    }
    if (attachment) {
      const fileError = validateAttachmentFile(attachment);
      if (fileError) errors.attachment = fileError;
    }
    return errors;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerMessage("");

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("company", company.trim());
      formData.append("email", email.trim());
      formData.append("contactNumber", contactNumber.trim());
      formData.append("serviceRequired", serviceRequired);
      formData.append("projectStage", projectStage);
      formData.append("projectDescription", projectDescription.trim());
      formData.append("expectedRequirements", expectedRequirements.trim());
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
          data.error || "Unable to submit enquiry. Please try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message || "Your project enquiry has been submitted."
      );
      setFullName("");
      setCompany("");
      setEmail("");
      setContactNumber("");
      setServiceRequired("");
      setProjectStage("");
      setProjectDescription("");
      setExpectedRequirements("");
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while submitting enquiry. Please check your connection and try again."
      );
    }
  }

  const inputBase =
    "mt-2 block w-full min-h-[46px] rounded-[3px] border bg-[#0B0D10] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#6E7682] transition-colors focus:border-[#FF873D] focus:outline-none";

  const fieldBorder = (name: string) =>
    fieldErrors[name] ? "border-red-500/80" : "border-[#292E35]";

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[4px] border border-[#FF873D]/50 bg-[#14181E] p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-[3px] bg-[#FF873D]/15 text-[#FF873D]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <p className="tech-label mt-6 text-[#FF873D]">ENQUIRY RECEIVED</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
          Project Brief Submitted Successfully.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A7B0] sm:text-base">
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
      className="rounded-[4px] border border-[#292E35] bg-[#14181E] p-6 sm:p-9"
    >
      <div className="border-b border-[#292E35] pb-5">
        <p className="tech-label text-[11px] text-[#FF873D]">
          PROJECT ENQUIRY BRIEF
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F5]">
          Tell Us About Your Hardware Requirement.
        </h2>
      </div>

      {/* Honeypot anti-spam field */}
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
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="tech-label text-[11px] text-[#A1A7B0]"
          >
            Full Name <span className="text-[#FF873D]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Aarav Mehta"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`${inputBase} ${fieldBorder("fullName")}`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        {/* Company / Organisation */}
        <div>
          <label
            htmlFor="company"
            className="tech-label text-[11px] text-[#A1A7B0]"
          >
            Company / Organisation
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company, lab, or university"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={`${inputBase} ${fieldBorder("company")}`}
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="tech-label text-[11px] text-[#A1A7B0]"
          >
            Email <span className="text-[#FF873D]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={`${inputBase} ${fieldBorder("email")}`}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
          )}
        </div>

        {/* Contact Number */}
        <div>
          <label
            htmlFor="contactNumber"
            className="tech-label text-[11px] text-[#A1A7B0]"
          >
            Contact Number
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            aria-invalid={Boolean(fieldErrors.contactNumber)}
            className={`${inputBase} ${fieldBorder("contactNumber")}`}
          />
          {fieldErrors.contactNumber && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.contactNumber}
            </p>
          )}
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="serviceRequired"
            className="tech-label text-[11px] text-[#A1A7B0]"
          >
            Service Required <span className="text-[#FF873D]">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            aria-invalid={Boolean(fieldErrors.serviceRequired)}
            className={`${inputBase} ${fieldBorder("serviceRequired")}`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.serviceRequired}
            </p>
          )}
        </div>

        {/* Current Project Stage */}
        <div>
          <label
            htmlFor="projectStage"
            className="tech-label text-[11px] text-[#A1A7B0]"
          >
            Current Project Stage <span className="text-[#FF873D]">*</span>
          </label>
          <select
            id="projectStage"
            name="projectStage"
            required
            value={projectStage}
            onChange={(e) => setProjectStage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.projectStage)}
            className={`${inputBase} ${fieldBorder("projectStage")}`}
          >
            <option value="" disabled>
              Select current stage
            </option>
            {PROJECT_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
          {fieldErrors.projectStage && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.projectStage}
            </p>
          )}
        </div>
      </div>

      {/* Project Description */}
      <div className="mt-5">
        <label
          htmlFor="projectDescription"
          className="tech-label text-[11px] text-[#A1A7B0]"
        >
          Project Description <span className="text-[#FF873D]">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={4}
          required
          placeholder="Outline your hardware concept, core interfaces, power/size constraints, or technical challenges..."
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          aria-invalid={Boolean(fieldErrors.projectDescription)}
          className={`${inputBase} min-h-[120px] resize-y ${fieldBorder(
            "projectDescription"
          )}`}
        />
        {fieldErrors.projectDescription && (
          <p className="mt-1.5 text-xs text-red-400">
            {fieldErrors.projectDescription}
          </p>
        )}
      </div>

      {/* Expected Requirements */}
      <div className="mt-5">
        <label
          htmlFor="expectedRequirements"
          className="tech-label text-[11px] text-[#A1A7B0]"
        >
          Expected Requirements
        </label>
        <textarea
          id="expectedRequirements"
          name="expectedRequirements"
          rows={3}
          placeholder="Target deliverables, estimated timeline, compliance targets, or quantity expectations (optional)..."
          value={expectedRequirements}
          onChange={(e) => setExpectedRequirements(e.target.value)}
          className={`${inputBase} min-h-[92px] resize-y ${fieldBorder(
            "expectedRequirements"
          )}`}
        />
      </div>

      {/* Optional File Attachment */}
      <div className="mt-5">
        <label
          htmlFor="attachment"
          className="tech-label text-[11px] text-[#A1A7B0]"
        >
          Optional File Attachment (PDF, ZIP, PNG, JPG — Max{" "}
          {MAX_ATTACHMENT_BYTES / (1024 * 1024)} MB)
        </label>
        <div
          className={`mt-2 flex flex-col gap-3 rounded-[3px] border border-dashed bg-[#0B0D10] p-4 sm:flex-row sm:items-center sm:justify-between ${fieldBorder(
            "attachment"
          )}`}
        >
          <div className="flex items-center gap-3 text-sm text-[#A1A7B0]">
            <Paperclip className="h-4 w-4 shrink-0 text-[#FF873D]" />
            {attachment ? (
              <span className="truncate text-[#F5F5F5]">
                {attachment.name}{" "}
                <span className="text-xs text-[#6E7682]">
                  ({(attachment.size / (1024 * 1024)).toFixed(2)} MB)
                </span>
              </span>
            ) : (
              <span>
                Attach block diagram, specification PDF, or reference archive
              </span>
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
              className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[3px] border border-[#292E35] bg-[#14181E] px-3.5 text-xs font-medium uppercase tracking-[0.12em] text-[#F5F5F5] transition-colors hover:border-[#FF873D]"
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
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[3px] border border-[#292E35] bg-[#14181E] text-[#A1A7B0] hover:border-red-500/60 hover:text-red-400"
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

      {/* Submit */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#292E35] pt-6">
        <p className="text-xs text-[#6E7682]">
          Need a mutual NDA before sharing schematics? Mention it in your brief.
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
            "Submit Project Enquiry"
          )}
        </ActionButton>
      </div>
    </form>
  );
}
