import { CONTACT_EMAIL, SOCIAL_URLS } from "./identity";

export function mailtoDraft(subject: string, body: string) {
  const params = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return `mailto:${CONTACT_EMAIL}?${params}`;
}

export function whatsappDraft(text: string) {
  return `${SOCIAL_URLS.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const DRAFTS = {
  servicesIndex: mailtoDraft(
    "Symptom - scope and price",
    "Hi Tabsir,\n\nThe symptom, in one sentence —\n\nStack —\nTimeline —\n",
  ),
};

export function symptomDraft(subject: string) {
  return mailtoDraft(
    `${subject} - enquiry`,
    `Hi Tabsir,\n\nThe symptom — ${subject}\n\nWhere it shows up —\nStack —\nTimeline —\n`,
  );
}
