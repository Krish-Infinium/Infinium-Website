"use client";

import Link from "next/link";
import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { companyEmail } from "../site-nav";
import {
  ALLOWED_CV_EXTENSIONS,
  MAX_CV_SIZE_BYTES,
  getFileExtension,
  validateCareerFields,
} from "@/lib/career/validation";

const inputClass =
  "w-full min-h-11 rounded-xl border border-[#cbdde5] bg-[#fbfdfe] px-4 py-3 text-sm text-[#104d78] placeholder:text-[#6b7f93] transition focus:border-[#0b93a8] focus:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8] disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "mb-1.5 block text-xs font-semibold text-[#104d78]";

type CareerValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  yearsExperience: string;
  currentCompany: string;
  currentCtc: string;
  expectedCtc: string;
  noticePeriod: string;
  website: string;
};

const initialCareerValues: CareerValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  yearsExperience: "",
  currentCompany: "",
  currentCtc: "",
  expectedCtc: "",
  noticePeriod: "",
  website: "",
};

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/**
 * Application form for the Sales Head vacancy on /career.
 * Submits multipart/form-data to POST /api/career/apply with client & server
 * validation, honeypot protection, and in-memory CV attachment forwarding.
 */
export default function CareerApplicationForm({ embedded = false }: { embedded?: boolean }) {
  const formId = useId();
  const [values, setValues] = useState<CareerValues>(initialCareerValues);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  function clearFieldError(key: string) {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  function updateField<K extends keyof CareerValues>(key: K, value: CareerValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    clearFieldError(key);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    clearFieldError("cv");
    if (!file) {
      setCvFile(null);
      return;
    }

    const ext = getFileExtension(file.name);
    if (!ALLOWED_CV_EXTENSIONS.includes(ext as (typeof ALLOWED_CV_EXTENSIONS)[number])) {
      setCvFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setFieldErrors((prev) => ({
        ...prev,
        cv: "Please upload a CV in PDF, DOC, or DOCX format only.",
      }));
      return;
    }

    if (file.size === 0) {
      setCvFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setFieldErrors((prev) => ({
        ...prev,
        cv: "The selected CV file is empty.",
      }));
      return;
    }

    if (file.size > MAX_CV_SIZE_BYTES) {
      setCvFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setFieldErrors((prev) => ({
        ...prev,
        cv: "CV file size must not exceed 4 MB.",
      }));
      return;
    }

    setCvFile(file);
  }

  function handleRemoveFile() {
    setCvFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    clearFieldError("cv");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const fieldResult = validateCareerFields(values);
    const errors: Record<string, string> = fieldResult.ok
      ? {}
      : { ...fieldResult.fieldErrors };

    if (!cvFile) {
      errors.cv = "Please upload your CV / Resume (PDF, DOC, or DOCX, max 4 MB).";
    } else {
      const ext = getFileExtension(cvFile.name);
      if (!ALLOWED_CV_EXTENSIONS.includes(ext as (typeof ALLOWED_CV_EXTENSIONS)[number])) {
        errors.cv = "Please upload a CV in PDF, DOC, or DOCX format only.";
      } else if (cvFile.size === 0) {
        errors.cv = "The selected CV file is empty.";
      } else if (cvFile.size > MAX_CV_SIZE_BYTES) {
        errors.cv = "CV file size must not exceed 4 MB.";
      }
    }

    if (!fieldResult.ok || Object.keys(errors).length > 0 || !cvFile) {
      setFieldErrors(errors);
      setStatus("error");
      setFeedback("Please check the highlighted fields and try again.");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setFieldErrors({});
    setFeedback("");

    try {
      const payload = new FormData();
      payload.append("firstName", values.firstName);
      payload.append("lastName", values.lastName);
      payload.append("email", values.email);
      payload.append("phone", values.phone);
      payload.append("city", values.city);
      payload.append("yearsExperience", values.yearsExperience);
      payload.append("currentCompany", values.currentCompany);
      payload.append("currentCtc", values.currentCtc);
      payload.append("expectedCtc", values.expectedCtc);
      payload.append("noticePeriod", values.noticePeriod);
      payload.append("website", values.website);
      payload.append("cv", cvFile);

      const response = await fetch("/api/career/apply", {
        method: "POST",
        body: payload,
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: string; fieldErrors?: Record<string, string> }
        | null;

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          result?.error ??
            `Unable to submit your application right now. Please email your CV to ${companyEmail}.`,
        );
        return;
      }

      setStatus("success");
      setFeedback(
        result.message ??
          "Thank you. Your application for Sales Head has been submitted successfully.",
      );
      setValues(initialCareerValues);
      setCvFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while submitting your application. Please try again or email ${companyEmail}.`,
      );
    } finally {
      submittingRef.current = false;
    }
  }

  const isBusy = status === "submitting";

  const wrapperClass = embedded
    ? "text-[#104d78]"
    : "rounded-2xl border border-[#dce8ee] bg-white p-6 text-[#104d78] shadow-xs sm:p-10";

  return (
    <div className={wrapperClass}>
      <form onSubmit={handleSubmit} noValidate aria-busy={isBusy}>
        {/* Hidden honeypot field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor={`${formId}-website`}>Leave this field blank</label>
          <input
            id={`${formId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="space-y-8">
          {/* 1. Personal Details */}
          <fieldset className="space-y-4">
            <legend className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
              Personal Details
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-firstName`} className={labelClass}>
                  First Name *
                </label>
                <input
                  id={`${formId}-firstName`}
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  required
                  disabled={isBusy}
                  autoComplete="given-name"
                  value={values.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.firstName)}
                  aria-describedby={
                    fieldErrors.firstName ? `${formId}-firstName-error` : undefined
                  }
                  className={`${inputClass} ${fieldErrors.firstName ? "border-rose-500" : ""}`}
                />
                {fieldErrors.firstName && (
                  <p
                    id={`${formId}-firstName-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${formId}-lastName`} className={labelClass}>
                  Last Name *
                </label>
                <input
                  id={`${formId}-lastName`}
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                  required
                  disabled={isBusy}
                  autoComplete="family-name"
                  value={values.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.lastName)}
                  aria-describedby={
                    fieldErrors.lastName ? `${formId}-lastName-error` : undefined
                  }
                  className={`${inputClass} ${fieldErrors.lastName ? "border-rose-500" : ""}`}
                />
                {fieldErrors.lastName && (
                  <p
                    id={`${formId}-lastName-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.lastName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${formId}-email`} className={labelClass}>
                  Email Address *
                </label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  disabled={isBusy}
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? `${formId}-email-error` : undefined}
                  className={`${inputClass} ${fieldErrors.email ? "border-rose-500" : ""}`}
                />
                {fieldErrors.email && (
                  <p
                    id={`${formId}-email-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${formId}-phone`} className={labelClass}>
                  Phone Number *
                </label>
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                  disabled={isBusy}
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? `${formId}-phone-error` : undefined}
                  className={`${inputClass} ${fieldErrors.phone ? "border-rose-500" : ""}`}
                />
                {fieldErrors.phone && (
                  <p
                    id={`${formId}-phone-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${formId}-city`} className={labelClass}>
                  City *
                </label>
                <input
                  id={`${formId}-city`}
                  name="city"
                  type="text"
                  placeholder="Ahmedabad"
                  required
                  disabled={isBusy}
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.city)}
                  aria-describedby={fieldErrors.city ? `${formId}-city-error` : undefined}
                  className={`${inputClass} ${fieldErrors.city ? "border-rose-500" : ""}`}
                />
                {fieldErrors.city && (
                  <p
                    id={`${formId}-city-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.city}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          {/* 2. Professional Details */}
          <fieldset className="space-y-4 border-t border-[#e5eef3] pt-7">
            <legend className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
              Professional Details
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-yearsExperience`} className={labelClass}>
                  Years of Experience *
                </label>
                <input
                  id={`${formId}-yearsExperience`}
                  name="yearsExperience"
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 7.5"
                  required
                  disabled={isBusy}
                  value={values.yearsExperience}
                  onChange={(e) => updateField("yearsExperience", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.yearsExperience)}
                  aria-describedby={
                    fieldErrors.yearsExperience
                      ? `${formId}-yearsExperience-error`
                      : undefined
                  }
                  className={`${inputClass} ${
                    fieldErrors.yearsExperience ? "border-rose-500" : ""
                  }`}
                />
                {fieldErrors.yearsExperience && (
                  <p
                    id={`${formId}-yearsExperience-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.yearsExperience}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${formId}-currentCompany`} className={labelClass}>
                  Current Company *
                </label>
                <input
                  id={`${formId}-currentCompany`}
                  name="currentCompany"
                  type="text"
                  placeholder="Current Company Name"
                  required
                  disabled={isBusy}
                  autoComplete="organization"
                  value={values.currentCompany}
                  onChange={(e) => updateField("currentCompany", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.currentCompany)}
                  aria-describedby={
                    fieldErrors.currentCompany
                      ? `${formId}-currentCompany-error`
                      : undefined
                  }
                  className={`${inputClass} ${
                    fieldErrors.currentCompany ? "border-rose-500" : ""
                  }`}
                />
                {fieldErrors.currentCompany && (
                  <p
                    id={`${formId}-currentCompany-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.currentCompany}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${formId}-currentCtc`} className={labelClass}>
                  Current CTC (LPA) *
                </label>
                <input
                  id={`${formId}-currentCtc`}
                  name="currentCtc"
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 18 or 18.5"
                  required
                  disabled={isBusy}
                  value={values.currentCtc}
                  onChange={(e) => updateField("currentCtc", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.currentCtc)}
                  aria-describedby={
                    fieldErrors.currentCtc ? `${formId}-currentCtc-error` : undefined
                  }
                  className={`${inputClass} ${fieldErrors.currentCtc ? "border-rose-500" : ""}`}
                />
                {fieldErrors.currentCtc && (
                  <p
                    id={`${formId}-currentCtc-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.currentCtc}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${formId}-expectedCtc`} className={labelClass}>
                  Expected CTC (LPA) *
                </label>
                <input
                  id={`${formId}-expectedCtc`}
                  name="expectedCtc"
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 24 or 24.5"
                  required
                  disabled={isBusy}
                  value={values.expectedCtc}
                  onChange={(e) => updateField("expectedCtc", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.expectedCtc)}
                  aria-describedby={
                    fieldErrors.expectedCtc ? `${formId}-expectedCtc-error` : undefined
                  }
                  className={`${inputClass} ${fieldErrors.expectedCtc ? "border-rose-500" : ""}`}
                />
                {fieldErrors.expectedCtc && (
                  <p
                    id={`${formId}-expectedCtc-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.expectedCtc}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${formId}-noticePeriod`} className={labelClass}>
                  Notice Period (Days) *
                </label>
                <input
                  id={`${formId}-noticePeriod`}
                  name="noticePeriod"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 30"
                  required
                  disabled={isBusy}
                  value={values.noticePeriod}
                  onChange={(e) => updateField("noticePeriod", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.noticePeriod)}
                  aria-describedby={
                    fieldErrors.noticePeriod
                      ? `${formId}-noticePeriod-error`
                      : undefined
                  }
                  className={`${inputClass} ${
                    fieldErrors.noticePeriod ? "border-rose-500" : ""
                  }`}
                />
                {fieldErrors.noticePeriod && (
                  <p
                    id={`${formId}-noticePeriod-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-rose-700"
                  >
                    {fieldErrors.noticePeriod}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          {/* 3. Resume */}
          <fieldset className="space-y-3 border-t border-[#e5eef3] pt-7">
            <legend className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
              Resume
            </legend>
            <div>
              <label htmlFor={`${formId}-cv`} className={labelClass}>
                Upload CV / Resume * (PDF, DOC, or DOCX · Max 4 MB)
              </label>

              <input
                ref={fileInputRef}
                id={`${formId}-cv`}
                name="cv"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                disabled={isBusy}
                onChange={handleFileChange}
                aria-invalid={Boolean(fieldErrors.cv)}
                aria-describedby={fieldErrors.cv ? `${formId}-cv-error` : undefined}
                className="sr-only"
              />

              <div
                className={`flex flex-col gap-3 rounded-xl border border-dashed bg-[#fbfdfe] p-5 sm:flex-row sm:items-center sm:justify-between ${
                  fieldErrors.cv ? "border-rose-500" : "border-[#b9cad6]"
                }`}
              >
                {cvFile ? (
                  <>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#104d78]">
                        {cvFile.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#526779]">
                        {formatFileSize(cvFile.size)} · Ready to upload
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-9 cursor-pointer items-center justify-center rounded-full border border-[#cbdde5] bg-white px-4 py-1.5 text-xs font-bold text-[#104d78] transition hover:border-[#0b93a8] hover:text-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Change File
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={handleRemoveFile}
                        className="inline-flex min-h-9 cursor-pointer items-center justify-center rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Remove File
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-sm font-medium text-[#104d78]">
                        Choose your resume file to attach
                      </p>
                      <p className="mt-0.5 text-xs text-[#526779]">
                        Accepted formats: PDF, DOC, DOCX (maximum 4 MB)
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#104d78] bg-white px-5 py-2 text-xs font-bold text-[#104d78] transition hover:bg-[#104d78] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Select CV File
                    </button>
                  </>
                )}
              </div>

              {fieldErrors.cv && (
                <p id={`${formId}-cv-error`} role="alert" className="mt-1.5 text-xs text-rose-700">
                  {fieldErrors.cv}
                </p>
              )}
            </div>
          </fieldset>

          {status === "success" && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900"
            >
              {feedback}
            </div>
          )}

          {status === "error" && feedback && (
            <div
              role="alert"
              aria-live="assertive"
              className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm leading-6 text-rose-900"
            >
              {feedback}
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-[#e5eef3] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#104d78] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBusy ? "Submitting Application..." : "Submit Application →"}
            </button>
            <p className="text-xs leading-5 text-[#526779]">
              Applying for <strong>Sales Head</strong>. Read our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
