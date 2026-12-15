import type { ContactFormData } from "./types";

const DRAFT_KEY = "julio-os:contact-draft";

export function loadContactDraft(): ContactFormData | null {
  try {
    const stored = sessionStorage.getItem(DRAFT_KEY);

    if (!stored) return null;

    const draft: unknown = JSON.parse(stored);

    if (
      typeof draft !== "object" ||
      draft === null ||
      !("name" in draft) ||
      !("email" in draft) ||
      !("subject" in draft) ||
      !("message" in draft) ||
      typeof draft.name !== "string" ||
      typeof draft.email !== "string" ||
      typeof draft.subject !== "string" ||
      typeof draft.message !== "string"
    ) {
      return null;
    }

    return {
      name: draft.name,
      email: draft.email,
      subject: draft.subject,
      message: draft.message,
    };
  } catch {
    return null;
  }
}

export function saveContactDraft(data: ContactFormData): boolean {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data));

    return true;
  } catch {
    return false;
  }
}

export function removeContactDraft(): boolean {
  try {
    sessionStorage.removeItem(DRAFT_KEY);

    return true;
  } catch {
    return false;
  }
}
