"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { buildMailto, USE_MAILTO_CONTACT } from "@/lib/mailto";
import {
  trimField,
  trimMessage,
  validateContactFields,
  type ContactField,
  type ContactFieldErrors,
} from "@/lib/validation";

const FIELD_ORDER: ContactField[] = [
  "name",
  "contact",
  "preferredContact",
  "message",
  "privacy",
];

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
    const preferredContact = trimField(data.get("preferredContact"), 20);
    const message = trimMessage(data.get("message"), 2000);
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
      preferredContact,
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
      const lines = [
        `Name: ${name}`,
        `Kontakt: ${contact}`,
        preferredContact ? `Bevorzugter Kontaktweg: ${preferredContact}` : null,
        "",
        message,
      ].filter(Boolean);
      window.location.href = buildMailto("Kontaktanfrage über kerstin-schork.de", lines.join("\n"));
      setStatus(
        "Ihr E-Mail-Programm öffnet sich mit der Anfrage. Bitte senden Sie die Nachricht dort ab. Alternativ erreichen Sie mich telefonisch.",
      );
      setPending(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          preferredContact,
          message,
          privacy,
          website,
        }),
      });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        setSubmitFailed(true);
        setStatus(payload.message ?? "Die Anfrage konnte nicht gesendet werden.");
        return;
      }
      form.reset();
      setStatus(payload.message ?? "Vielen Dank. Ihre Anfrage ist angekommen.");
    } catch {
      setSubmitFailed(true);
      setStatus(
        "Die Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es später erneut oder rufen Sie an.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={status ? `${formId}-status` : undefined}>
      <p className="form-health-notice" role="note">
        <strong>Bitte keine Gesundheitsdaten hier senden.</strong> Schicken Sie keine Diagnosen,
        Arztbriefe, Rezepte oder Fotos von Wunden über dieses Formular. Dafür melde ich mich
        persönlich bei Ihnen.
      </p>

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
        Telefon oder E-Mail
        <input
          name="contact"
          required
          maxLength={120}
          autoComplete="tel email"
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
        Bevorzugter Kontaktweg (optional)
        <select
          name="preferredContact"
          defaultValue=""
          aria-invalid={errors.preferredContact ? true : undefined}
          aria-describedby={
            errors.preferredContact ? `${formId}-preferred-error` : undefined
          }
          onChange={() => clearFieldError("preferredContact")}
        >
          <option value="">Keine Angabe</option>
          <option value="Telefon">Telefon</option>
          <option value="E-Mail">E-Mail</option>
        </select>
        {errors.preferredContact ? (
          <span id={`${formId}-preferred-error`} className="field-error" role="alert">
            {errors.preferredContact}
          </span>
        ) : null}
      </label>

      <label>
        Kurze Nachricht
        <textarea
          name="message"
          required
          maxLength={2000}
          rows={4}
          placeholder="z. B. Wunschtermin, Ort, Rückrufzeiten – ohne medizinische Details"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
          onInput={() => clearFieldError("message")}
        />
        {errors.message ? (
          <span id={`${formId}-message-error`} className="field-error" role="alert">
            {errors.message}
          </span>
        ) : null}
      </label>

      <SetupSubmitRow formId={formId} errors={errors} clearFieldError={clearFieldError} pending={pending} />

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

function SetupSubmitRow({
  formId,
  errors,
  clearFieldError,
  pending,
}: {
  formId: string;
  errors: ContactFieldErrors;
  clearFieldError: (field: ContactField) => void;
  pending: boolean;
}) {
  return (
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
  );
}