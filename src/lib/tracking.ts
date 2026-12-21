/**
 * Centralized Google Tag Manager (GTM) dataLayer & Consent Mode v2 helpers.
 * No PII (names, emails, form text) is ever sent into analytics events.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_STORAGE_KEY = "tg_cookie_consent_v2";

function pushEvent(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function trackGenerateLead(leadSource: "contact_form" | "enquiry_modal") {
  pushEvent({
    event: "generate_lead",
    lead_source: leadSource,
  });
}

export function trackContactClick(method: "email" | "phone" | "whatsapp", location: string) {
  pushEvent({
    event: "contact_click",
    method,
    location,
  });
}

export function trackChatStart() {
  pushEvent({
    event: "chat_start",
  });
}

export function trackViewCaseStudy(slug: string, title: string) {
  pushEvent({
    event: "view_case_study",
    case_study_slug: slug,
    case_study_title: title,
  });
}

export function trackFileDownload(fileName: string) {
  pushEvent({
    event: "file_download",
    file_name: fileName,
  });
}

export function getSavedConsent(): "granted" | "denied" | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
    return null;
  } catch {
    return null;
  }
}

export function applyConsentChoice(choice: "granted" | "denied") {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* storage blocked */
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: choice,
      ad_storage: choice,
      ad_user_data: choice,
      ad_personalization: choice,
    });
  } else {
    window.dataLayer.push({
      event: "consent_update",
      analytics_storage: choice,
      ad_storage: choice,
      ad_user_data: choice,
      ad_personalization: choice,
    });
  }
}
