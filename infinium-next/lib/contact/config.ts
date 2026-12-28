/**
 * Independent feature flag helper for the optional General Inquiry form.
 * Set NEXT_PUBLIC_ENABLE_GENERAL_INQUIRY=false in .env.local (or remove the
 * <GeneralInquiryForm /> block in app/contact/page.tsx) to disable it without
 * affecting the Project Discussion form or any other page.
 */
export function isGeneralInquiryEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_GENERAL_INQUIRY !== "false";
}
