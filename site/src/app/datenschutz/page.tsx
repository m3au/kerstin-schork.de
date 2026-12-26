import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutz" };

export default function DatenschutzPage() {
  return (
    <LegalShell title="Datenschutzerklärung">
      <p>
        Diese Erklärung beschreibt, welche personenbezogenen Daten beim Besuch dieser Website und bei
        der Nutzung der Formulare verarbeitet werden (Art. 13 DSGVO).
      </p>

      <h2>Verantwortliche</h2>
      <p>
        {SITE.name}
        <br />
        {SITE.street}
        <br />
        {SITE.city}
        <br />
        Telefon: {SITE.phoneDisplay}
        <br />
        E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>

      <h2>Hosting und Server-Logs</h2>
      <p>
        Diese Website wird als statische Seiten über GitHub Pages (GitHub, Inc.) ausgeliefert. Beim
        Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Daten, etwa IP-Adresse, Datum
        und Uhrzeit, aufgerufene Seite, Browsertyp und Referrer. Die Verarbeitung erfolgt zur
        Auslieferung der Website und zur Abwehr von Störungen auf Grundlage von Art. 6 Abs. 1 lit. f
        DSGVO. Die Logs werden nur so lange gespeichert, wie es für Betrieb und Sicherheit
        erforderlich ist.
      </p>

      <h2>Kontaktformular</h2>
      <p>
        Wenn Sie das Kontaktformular nutzen, öffnet sich Ihr E-Mail-Programm mit Name, E-Mail-Adresse
        oder Telefonnummer und Ihrer Nachricht an {SITE.email}. Die Website selbst speichert diese
        Angaben nicht. Die Nachricht wird erst übermittelt, wenn Sie die E-Mail absenden. Ich
        verwende die Angaben, um die Anfrage zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
        DSGVO, soweit es um die Anbahnung oder Durchführung eines Versorgungs- oder
        Beratungsverhältnisses geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Die Angaben werden nicht an
        Dritte verkauft. Sie werden gelöscht, wenn die Anfrage abschließend bearbeitet ist und keine
        gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>Erfahrungsberichte</h2>
      <p>
        Wenn Sie einen Erfahrungsbericht senden, öffnet sich Ihr E-Mail-Programm mit Name oder
        Initialen, Rolle, Bewertung, dem Berichtstext und Ihrer Einwilligung zur Veröffentlichung.
        Die Website selbst speichert den Bericht nicht. Nach Eingang der E-Mail prüfe ich den Text
        und veröffentliche ihn erst nach Freigabe. Rechtsgrundlage für die Veröffentlichung ist Ihre
        Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Sie können die Einwilligung jederzeit mit
        Wirkung für die Zukunft widerrufen. Nach einem Widerruf wird der veröffentlichte Bericht
        entfernt.
      </p>

      <h2>Lokale Speicherung (Bewegung reduzieren)</h2>
      <p>
        Wenn Sie „Bewegung reduzieren“ wählen, speichert die Website diese Entscheidung nur lokal in
        Ihrem Browser (localStorage, Schlüssel „kerstin-reduced-motion“). Die Angabe wird nicht an
        mich oder an den Hosting-Anbieter übermittelt. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG
        i. V. m. Art. 6 Abs. 1 lit. f DSGVO (Speicherung zur Gewährleistung einer von Ihnen
        ausdrücklich gewünschten Darstellung). Sie können den Eintrag im Browser löschen oder die
        Einstellung auf der Website wieder ändern (Menü oder Fußbereich).
      </p>

      <h2>Keine Analyse-Cookies, kein Cookie-Banner</h2>
      <p>
        Diese Website setzt keine Tracking-Cookies, keine Analyse- oder Werbedienste und keine
        eingebetteten Drittanbieter-Schriften ein. Schriftarten werden lokal über die Website
        ausgeliefert. Es werden keine nicht notwendigen Informationen auf Ihrem Endgerät gespeichert;
        daher ist kein Cookie-Einwilligungsbanner erforderlich (§ 25 TDDDG).
      </p>

      <h2>Externe Links</h2>
      <p>
        Verlinkungen (z. B. LinkedIn) führen zu Angeboten Dritter. Für Datenverarbeitungen dort
        gelten die jeweiligen Anbieter. Ich habe keinen Einfluss auf deren Inhalte und
        Datenschutzpraktiken.
      </p>

      <h2>Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit und Widerspruch. Außerdem können Sie sich bei einer
        Datenschutzaufsichtsbehörde beschweren, in Bayern beim Bayerischen Landesamt für
        Datenschutzaufsicht.
      </p>

      <h2>Kontakt in Datenschutzfragen</h2>
      <p>
        Schreiben Sie an <a href={`mailto:${SITE.email}`}>{SITE.email}</a> oder postalisch an die
        oben genannte Anschrift.
      </p>
    </LegalShell>
  );
}