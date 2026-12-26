"use client";

import { useEffect, useId, useRef, useState } from "react";
import { buildMailto } from "@/lib/mailto";
import {
  trimField,
  trimMessage,
  validateTestimonialFields,
  type TestimonialField,
  type TestimonialFieldErrors,
} from "@/lib/validation";

const FIELD_ORDER: TestimonialField[] = [
  "displayName",
  "role",
  "rating",
  "body",
  "consent",
];

export function TestimonialForm() {
  const [status, setStatus] = useState("");
  const [submitFailed, setSubmitFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<TestimonialFieldErrors>({});
  const statusRef = useRef<HTMLParagraphElement>(null);
  const formId = useId();

  useEffect(() => {
    if (!status) return;
    const reduced =
      document.documentElement.getAttribute("data-reduced-motion") === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    statusRef.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }, [status]);

  function clearFieldError(field: TestimonialField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setSubmitFailed(false);
    setStatus("");
    setErrors({});

    const website = trimField(data.get("website"), 80);
    const displayName = trimField(data.get("displayName"), 80);
    const role = trimField(data.get("role"), 80);
    const rating = Number(data.get("rating"));
    const body = trimMessage(data.get("body"), 2000);
    const consent = data.get("consent") === "on";

    if (website !== "") {
      form.reset();
      setStatus(
        "Vielen Dank für Ihren Erfahrungsbericht! Er wird nach kurzer Prüfung veröffentlicht.",
      );
      setPending(false);
      return;
    }

    const fieldErrors = validateTestimonialFields({
      displayName,
      role,
      rating,
      body,
      consent,
    });
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setSubmitFailed(true);
      setStatus("Bitte korrigieren Sie die markierten Felder.");
      setPending(false);
      const first = FIELD_ORDER.find((field) => fieldErrors[field]);
      if (first) {
        const el = form.elements.namedItem(first);
        if (el instanceof HTMLElement) el.focus();
      }
      return;
    }

    const mailBody = [
      `Name oder Initialen: ${displayName}`,
      `Rolle: ${role}`,
      `Bewertung: ${rating} Sterne`,
      "",
      body,
      "",
      "Einwilligung zur Veröffentlichung nach Prüfung: ja",
    ].join("\n");
    window.location.href = buildMailto("Erfahrungsbericht über kerstin-schork.de", mailBody);
    setStatus(
      "Ihr E-Mail-Programm öffnet sich mit dem Erfahrungsbericht. Bitte senden Sie die Nachricht dort ab.",
    );
    setPending(false);
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <p className="form-health-notice" role="note">
        <strong>Keine Krankheits- oder Wunddetails.</strong> Bitte keine Diagnosen, Wundbeschreibungen,
        Fotos oder anderen Gesundheitsdaten schreiben. Veröffentlicht wird nur eine allgemeine
        Erfahrung mit Name oder Initialen und Rolle – nach Ihrer ausdrücklichen Einwilligung und
        meiner Prüfung.
      </p>
      <label className="hp">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label>
        Name oder Initialen
        <input
          name="displayName"
          required
          maxLength={80}
          aria-invalid={errors.displayName ? true : undefined}
          aria-describedby={errors.displayName ? `${formId}-name-error` : undefined}
          onInput={() => clearFieldError("displayName")}
        />
        {errors.displayName ? (
          <span id={`${formId}-name-error`} className="field-error" role="alert">
            {errors.displayName}
          </span>
        ) : null}
      </label>

      <label>
        Rolle
        <select
          name="role"
          required
          defaultValue=""
          aria-invalid={errors.role ? true : undefined}
          aria-describedby={errors.role ? `${formId}-role-error` : undefined}
          onChange={() => clearFieldError("role")}
        >
          <option value="" disabled>
            Bitte wählen
          </option>
          <option>Patientin oder Patient</option>
          <option>Angehörige oder Angehöriger</option>
          <option>Ärztin oder Arzt</option>
        </select>
        {errors.role ? (
          <span id={`${formId}-role-error`} className="field-error" role="alert">
            {errors.role}
          </span>
        ) : null}
      </label>

      <label>
        Bewertung
        <select
          name="rating"
          required
          defaultValue="5"
          aria-invalid={errors.rating ? true : undefined}
          aria-describedby={errors.rating ? `${formId}-rating-error` : undefined}
        >
          <option value="5">5 Sterne</option>
          <option value="4">4 Sterne</option>
          <option value="3">3 Sterne</option>
          <option value="2">2 Sterne</option>
          <option value="1">1 Stern</option>
        </select>
        {errors.rating ? (
          <span id={`${formId}-rating-error`} className="field-error" role="alert">
            {errors.rating}
          </span>
        ) : null}
      </label>

      <label>
        Erfahrungsbericht
        <textarea
          name="body"
          required
          maxLength={2000}
          placeholder="z. B. wie die Terminvereinbarung war oder wie Sie die Betreuung erlebt haben – ohne medizinische Einzelheiten"
          aria-invalid={errors.body ? true : undefined}
          aria-describedby={errors.body ? `${formId}-body-error` : undefined}
          onInput={() => clearFieldError("body")}
        />
        {errors.body ? (
          <span id={`${formId}-body-error`} className="field-error" role="alert">
            {errors.body}
          </span>
        ) : null}
      </label>

      <label className={`check${errors.consent ? " check-invalid" : ""}`}>
        <input
          name="consent"
          type="checkbox"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
          onChange={() => clearFieldError("consent")}
        />
        <span>
          Ich willige ein, dass mein Erfahrungsbericht nach Prüfung mit Name oder Initialen, Rolle
          und Bewertung auf dieser Website veröffentlicht wird. Die Einwilligung kann ich jederzeit
          widerrufen.
        </span>
      </label>
      {errors.consent ? (
        <span id={`${formId}-consent-error`} className="field-error field-error-block" role="alert">
          {errors.consent}
        </span>
      ) : null}

      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Wird vorbereitet …" : "Erfahrung teilen"}
      </button>
      <p
        ref={statusRef}
        className={`form-status${submitFailed ? " form-status-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </form>
  );
}