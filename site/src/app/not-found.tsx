import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description:
    "Diese Seite gibt es nicht oder sie wurde verschoben. Über die Startseite von Kerstin Schork finden Sie alle Informationen zur mobilen Wundversorgung.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <LegalShell title="Seite nicht gefunden" eyebrow="Fehler 404">
      <p>
        Diese Seite gibt es nicht oder sie wurde verschoben. Über die Startseite finden Sie alle
        Informationen zur mobilen Wundversorgung in {SITE.region}.
      </p>
      <p>
        <Link className="btn btn-primary" href="/">
          Zur Startseite
        </Link>
      </p>
      <p>
        Sie erreichen mich telefonisch unter <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> oder
        per E-Mail an <a href={"mailto:" + SITE.email}>{SITE.email}</a>. Termine nach Vereinbarung.
      </p>
    </LegalShell>
  );
}
