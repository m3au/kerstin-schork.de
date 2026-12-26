const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+0-9][0-9\s/().-]{5,30}$/;

export function trimField(value: FormDataEntryValue | null, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function trimMessage(value: FormDataEntryValue | null, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

export function isValidContact(value: string): boolean {
  return EMAIL_PATTERN.test(value) || PHONE_PATTERN.test(value);
}

export function isValidRating(value: number): boolean {
  return Number.isInteger(value) && value >= 1 && value <= 5;
}

export type ContactField =
  | "name"
  | "contact"
  | "preferredContact"
  | "message"
  | "privacy";

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

const PREFERRED = new Set(["Telefon", "E-Mail", ""]);

export function validateContactFields(input: {
  name: string;
  contact: string;
  preferredContact: string;
  message: string;
  privacy: boolean;
}): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (input.name.length < 2) {
    errors.name = "Bitte geben Sie Ihren Namen an (mindestens 2 Zeichen).";
  }

  if (!input.contact) {
    errors.contact =
      "Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.";
  } else if (!isValidContact(input.contact)) {
    errors.contact =
      "Bitte eine gültige E-Mail (z. B. name@beispiel.de) oder Telefonnummer (z. B. +49 152 1234567) eingeben.";
  }

  if (!PREFERRED.has(input.preferredContact)) {
    errors.preferredContact = "Bitte wählen Sie Telefon oder E-Mail – oder lassen Sie das Feld leer.";
  }

  if (input.message.length < 5) {
    errors.message = "Bitte schreiben Sie eine kurze Nachricht (mindestens 5 Zeichen).";
  }

  if (!input.privacy) {
    errors.privacy =
      "Bitte bestätigen Sie, dass Sie die Datenschutzhinweise gelesen haben.";
  }

  return errors;
}

export type TestimonialField = "displayName" | "role" | "rating" | "body" | "consent";

export type TestimonialFieldErrors = Partial<Record<TestimonialField, string>>;

export function validateTestimonialFields(input: {
  displayName: string;
  role: string;
  rating: number;
  body: string;
  consent: boolean;
}): TestimonialFieldErrors {
  const errors: TestimonialFieldErrors = {};

  if (input.displayName.length < 2) {
    errors.displayName =
      "Bitte geben Sie einen Namen oder Initialen an (mindestens 2 Zeichen).";
  }
  if (!input.role) {
    errors.role = "Bitte wählen Sie eine Rolle.";
  }
  if (!isValidRating(input.rating)) {
    errors.rating = "Bitte wählen Sie eine Bewertung zwischen 1 und 5 Sternen.";
  }
  const medicalLeak =
    /\b(diagnose|icd|wunde[nr]?|ulcus|diabetes|foto|bild|befund|verordnung|rezept)\b/i.test(
      input.body,
    );
  if (input.body.length < 20) {
    errors.body =
      "Bitte schreiben Sie Ihren Erfahrungsbericht in mindestens 20 Zeichen.";
  } else if (medicalLeak) {
    errors.body =
      "Bitte keine medizinischen Details, Diagnosen oder Wundbeschreibungen – nur Ihre allgemeine Erfahrung mit der Betreuung.";
  }
  if (!input.consent) {
    errors.consent =
      "Bitte willigen Sie in die Prüfung und Veröffentlichung ein.";
  }

  return errors;
}