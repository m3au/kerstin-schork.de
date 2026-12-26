import { describe, expect, it } from "vitest";
import {
  isValidContact,
  validateContactFields,
  validateTestimonialFields,
} from "@/lib/validation";

describe("isValidContact", () => {
  it("accepts email and German phone formats", () => {
    expect(isValidContact("name@beispiel.de")).toBe(true);
    expect(isValidContact("+49 152 24855342")).toBe(true);
  });

  it("rejects free-text contact like Bruno's test", () => {
    expect(isValidContact("bruno 12312")).toBe(false);
  });
});

describe("validateContactFields", () => {
  it("returns per-field errors for invalid submission", () => {
    const errors = validateContactFields({
      name: "t",
      contact: "bruno 12312",
      preferredContact: "",
      message: "hi",
      privacy: false,
    });
    expect(errors.name).toBeTruthy();
    expect(errors.contact).toMatch(/E-Mail|Telefon/);
    expect(errors.message).toBeTruthy();
    expect(errors.privacy).toBeTruthy();
  });

  it("accepts Bruno-style short valid message (5 chars)", () => {
    const errors = validateContactFields({
      name: "bruno palma",
      contact: "brunopalma@gmail.com",
      preferredContact: "",
      message: "asddd",
      privacy: true,
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it("accepts valid minimal submission", () => {
    const errors = validateContactFields({
      name: "Maria Müller",
      contact: "kontakt@beispiel.de",
      preferredContact: "E-Mail",
      message: "Bitte Rückruf nächste Woche.",
      privacy: true,
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});

describe("validateTestimonialFields", () => {
  it("blocks obvious medical detail leaks", () => {
    const errors = validateTestimonialFields({
      displayName: "A. B.",
      role: "Angehörige oder Angehöriger",
      rating: 5,
      body: "Die Wunde am Unterschenkel wurde sehr gut versorgt und ist fast verheilt.",
      consent: true,
    });
    expect(errors.body).toMatch(/medizinischen/);
  });
});