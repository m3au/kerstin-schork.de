import { LegalShell } from "@/components/LegalShell";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/impressum/", "Impressum", {
  description:
    "Impressum von Kerstin Schork, ICW-Wundexpertin in Miltenberg: Anbieterin, Kontakt, Berufsbezeichnung und berufsrechtliche Angaben zur Wundversorgung.",
});

export default function ImpressumPage() {
  return (
    <LegalShell title="Impressum">
      <p>Angaben gemäß § 5 DDG</p>

      <h2>Anbieterin</h2>
      <p>
        {SITE.name}
        <br />
        {SITE.street}
        <br />
        {SITE.city}
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
        <br />
        E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>

      <h2>Berufsbezeichnung</h2>
      <p>
        Examinierte Altenpflegerin
        <br />
        Berufsbezeichnung verliehen in Deutschland durch die Regierung von Unterfranken (Würzburg).
      </p>

      <h2>Zusatzqualifikation</h2>
      <p>Wundexpertin ICW (PersCert TÜV)</p>

      <h2>Berufsrechtliche Angaben</h2>
      <p>
        Die Tätigkeit erfolgt als examinierte Altenpflegerin im Rahmen ärztlich verordneter
        Wundversorgung und produktneutraler Beratung. Es erfolgt keine ärztliche Diagnosestellung und
        keine eigenständige Therapieentscheidung.
      </p>
      <p>
        Zuständig für die staatliche Anerkennung der Berufsbezeichnung Altenpflegerin ist die
        Regierung von Unterfranken, Residenzplatz 1, 97070 Würzburg (Landkreis Miltenberg,
        Regierungsbezirk Unterfranken, Freistaat Bayern).
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        {SITE.name}
        <br />
        {SITE.street}
        <br />
        {SITE.city}
      </p>

      <h2>EU-Streitschlichtung</h2>
      <p>
        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
        <a href="https://ec.europa.eu/consumers/odr/" rel="noopener noreferrer" target="_blank">
          https://ec.europa.eu/consumers/odr/
        </a>
        . Ich bin nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Hinweis zur Tätigkeit</h2>
      <p>
        Die Wundversorgung erfolgt ausschließlich nach ärztlicher Verordnung. Es erfolgt keine
        ärztliche Diagnosestellung und keine Therapieentscheidung.
      </p>

      <h2>Angaben in Vorbereitung</h2>
      <p>
        Umsatzsteuer-Identifikationsnummer bzw. Hinweis auf die Anwendung der Kleinunternehmerregelung
        nach § 19 UStG sowie Angaben zu einer Berufshaftpflichtversicherung werden ergänzt, sobald
        die Unterlagen vorliegen.
      </p>
    </LegalShell>
  );
}