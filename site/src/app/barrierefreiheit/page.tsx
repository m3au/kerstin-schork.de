import { LegalShell } from "@/components/LegalShell";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/barrierefreiheit/", "Barrierefreiheit", {
  description:
    "Erklärung zur Barrierefreiheit von kerstin-schork.de: Stand der Barrierefreiheit, bekannte Grenzen und Kontaktmöglichkeit für Feedback und Hinweise.",
});

export default function BarrierefreiheitPage() {
  return (
    <LegalShell title="Barrierefreiheit">
      <p>
        Diese Website soll die Anforderungen der WCAG 2.1 auf Stufe AA und die Ziele der BITV 2.0
        erfüllen. Eine unabhängige Prüfung durch eine externe Stelle liegt noch nicht vor.
      </p>

      <h2>Was die Website dafür vorsieht</h2>
      <ul>
        <li>Deutsche Sprachauszeichnung, eine Hauptüberschrift je Seite und eine klare Überschriftenfolge.</li>
        <li>Bereiche für Kopf, Navigation, Inhalt und Fuß sowie ein Sprunglink „Zum Inhalt springen“.</li>
        <li>Bedienung mit der Tastatur, sichtbare Fokuszustände und ausreichend große Schaltflächen.</li>
        <li>
          Textalternativen für inhaltliche Bilder und zurückhaltende Bewegung; bei „Bewegung
          reduzieren“ im Betriebssystem weniger Scroll- und Einblend-Animationen.
        </li>
        <li>Inhalte, die auch bei Vergrößerung und auf schmalen Bildschirmen lesbar bleiben sollen.</li>
        <li>Formulare mit verständlichen Fehlermeldungen je Feld.</li>
      </ul>

      <h2>Bekannte Grenzen</h2>
      <p>
        Das Kontaktformular und das Formular für Erfahrungsberichte öffnen das E-Mail-Programm des
        jeweiligen Geräts. Wer kein E-Mail-Programm eingerichtet hat, kann direkt an{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> schreiben oder unter{" "}
        <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> anrufen.
      </p>

      <h2>Feedback und Kontakt</h2>
      <p>
        Wenn Ihnen eine Barriere auffällt, schreiben Sie bitte an{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> oder postalisch an {SITE.name},{" "}
        {SITE.street}, {SITE.city}. Nennen Sie möglichst die Seite und was Ihnen die Nutzung
        erschwert.
      </p>
    </LegalShell>
  );
}