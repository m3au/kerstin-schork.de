"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { buildMailto, USE_MAILTO_CONTACT } from "@/lib/mailto";
import { SITE } from "@/lib/site";
import {
  trimField,
  trimMessage,
  validateContactFields,
  type ContactField,
  type ContactFieldErrors,
} from "@/lib/validation";

const FIELD_ORDER: ContactField[] = ["name", "contact", "message", "privacy"];

const FALLBACK_HINT = `Alternativ: ${SITE.phoneDisplay} oder ${SITE.email}.`;

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [submitFailed, setSubmitFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const statusRef = useRef<HTMLParagraphElement>(null);
  const formId = useId();

  useEffect(() => {
    if (!status) return;
    const reduced =
      document.documentElement.getAttribute("data-reduced-motion") === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    statusRef.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }, [status]);

  function clearFieldError(field: ContactField) {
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
    const name = trimField(data.get("name"), 80);
    const contact = trimField(data.get("contact"), 120);
    const message = trimMessage(data.get("message"), 4000);
    const privacy = data.get("privacy") === "on";

    if (website !== "") {
      form.reset();
      setStatus("Vielen Dank. Ihre Anfrage ist angekommen.");
      setPending(false);
      return;
    }

    const fieldErrors = validateContactFields({
      name,
      contact,
      preferredContact: "",
      message,
      privacy,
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

    if (USE_MAILTO_CONTACT) {
      const lines = [`Name: ${name}`, `Kontakt: ${contact}`, "", message];
      window.location.href = buildMailto("Kontaktanfrage über kerstin-schork.de", lines.join("\n"));
      setStatus(
        `Ihr E-Mail-Programm öffnet sich mit der Anfrage. Bitte senden Sie die Nachricht dort ab. ${FALLBACK_HINT}`,
      );
      setPending(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, contact, message, privacy, website }),
      });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        setSubmitFailed(true);
        setStatus(
          `${payload.message ?? "Die Anfrage konnte nicht gesendet werden."} ${FALLBACK_HINT}`,
        );
        return;
      }
      form.reset();
      setStatus(payload.message ?? "Vielen Dank. Ihre Anfrage ist angekommen.");
    } catch {
      setSubmitFailed(true);
      setStatus(
        `Die Anfrage konnte gerade nicht gesendet werden — das liegt nicht an Ihren Eingaben. Bitte versuchen Sie es später erneut. ${FALLBACK_HINT}`,
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={onSubmit}
      noValidate
      aria-describedby={status ? `${formId}-status` : undefined}
    >
      <label className="hp">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label>
        Name
        <input
          name="name"
          required
          maxLength={80}
          autoComplete="name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${formId}-name-error` : undefined}
          onInput={() => clearFieldError("name")}
        />
        {errors.name ? (
          <span id={`${formId}-name-error`} className="field-error" role="alert">
            {errors.name}
          </span>
        ) : null}
      </label>

      <label>
        E-Mail oder Telefon
        <input
          name="contact"
          required
          maxLength={120}
          autoComplete="email"
          aria-invalid={errors.contact ? true : undefined}
          aria-describedby={errors.contact ? `${formId}-contact-error` : undefined}
          onInput={() => clearFieldError("contact")}
        />
        {errors.contact ? (
          <span id={`${formId}-contact-error`} className="field-error" role="alert">
            {errors.contact}
          </span>
        ) : null}
      </label>

      <label>
        Anliegen
        <textarea
          name="message"
          required
          maxLength={4000}
          rows={4}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={`${formId}-message-hint${errors.message ? ` ${formId}-message-error` : ""}`}
          onInput={() => clearFieldError("message")}
        />
        <span id={`${formId}-message-hint`} className="form-hint">
          Kurz reicht: mindestens 5 Zeichen, ohne medizinische Details oder Fotos.
        </span>
        {errors.message ? (
          <span id={`${formId}-message-error`} className="field-error" role="alert">
            {errors.message}
          </span>
        ) : null}
      </label>

      <div className="form-submit-row">
        <label className={`check${errors.privacy ? " check-invalid" : ""}`}>
          <input
            name="privacy"
            type="checkbox"
            required
            aria-invalid={errors.privacy ? true : undefined}
            aria-describedby={errors.privacy ? `${formId}-privacy-error` : undefined}
            onChange={() => clearFieldError("privacy")}
          />
          <span>
            Ich habe die Hinweise in der <Link href="/datenschutz/">Datenschutzerklärung</Link>{" "}
            gelesen. Meine Angaben werden nur zur Bearbeitung dieser Anfrage verwendet.
          </span>
        </label>
        {errors.privacy ? (
          <span id={`${formId}-privacy-error`} className="field-error field-error-block" role="alert">
            {errors.privacy}
          </span>
        ) : null}
        <button className="btn btn-primary form-submit-btn" type="submit" disabled={pending}>
          {pending ? "Wird vorbereitet …" : "Anfrage senden"}
        </button>
      </div>

      <p
        ref={statusRef}
        id={`${formId}-status`}
        className={`form-status${submitFailed ? " form-status-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </form>
  );
}