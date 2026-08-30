import { CONTACT_EMAIL, SOCIAL_URLS } from "./identity";

export function mailtoDraft(subject: string, body: string) {
  const params = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return `mailto:${CONTACT_EMAIL}?${params}`;
}

export function whatsappDraft(text: string) {
  return `${SOCIAL_URLS.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const DRAFTS = {
  hero: mailtoDraft(
    "Project enquiry",
    "Hi Tabsir,\n\nWhat I'm building —\nWhere it's stuck —\nTimeline —\n",
  ),
  projectsOutro: mailtoDraft(
    "New build - starting a project",
    "Hi Tabsir,\n\nI came from your work section. Mine:\n\nWhat it does —\nWho it's for —\nTimeline —\n",
  ),
  skills: mailtoDraft(
    "Putting the stack to work",
    "Hi Tabsir,\n\nThe part of your stack I need —\nWhat I'm building —\nTimeline —\n",
  ),
  about: mailtoDraft(
    "Starting a conversation",
    "Hi Tabsir,\n\nWhat I'm working on —\nWhat I need help with —\n",
  ),
  footer: mailtoDraft(
    "Something to build (or something that's breaking)",
    "Hi Tabsir,\n\nWhich one — building / breaking\nWhat it is —\nWhere it hurts —\n",
  ),
  servicesIndex: mailtoDraft(
    "Symptom - scope and price",
    "Hi Tabsir,\n\nThe symptom, in one sentence —\n\nStack —\nTimeline —\n",
  ),
  whatsapp: whatsappDraft(
    "Hi Tabsir — found you through tabsircg.com. I'd like to talk about a build.",
  ),
};

export function caseStudyDraft(projectName: string) {
  return mailtoDraft(
    `${projectName} case study - enquiry`,
    `Hi Tabsir,\n\nI just read the ${projectName} case study. I want something similar:\n\nWhat it does —\nTimeline —\n`,
  );
}

export function symptomDraft(subject: string) {
  return mailtoDraft(
    `${subject} - enquiry`,
    `Hi Tabsir,\n\nThe symptom — ${subject}\n\nWhere it shows up —\nStack —\nTimeline —\n`,
  );
}
