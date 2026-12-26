import { ContactForm } from "@/components/ContactForm";
import { CtaActions } from "@/components/CtaActions";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TestimonialForm } from "@/components/TestimonialForm";
import { FAQ_ITEMS } from "@/content/faq";
import { withBasePath } from "@/lib/paths";
import { SITE } from "@/lib/site";

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: SITE.name,
  description:
    "Mobile private Wundversorgung und produktneutrale Wundberatung im Raum Miltenberg und Amorbach.",
  url: SITE.url,
  telephone: SITE.phoneDisplay,
  email: SITE.email,
  image: `https://kerstin-schork.de${withBasePath("/images/kerstin-portrait.jpg")}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.street,
    postalCode: "63897",
    addressLocality: "Miltenberg",
    addressRegion: "Bayern",
    addressCountry: "DE",
  },
  areaServed: ["Miltenberg", "Amorbach", "Kleinheubach", "Bürgstadt", "Churfranken"],
  sameAs: [SITE.linkedIn],
};

export function HomeContent() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Reveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        <section className="hero hero--editorial">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                Kerstin Schork · Examinierte Altenpflegefachkraft &amp; Wundexpertin ICW
              </p>
              <h1>Mobile Wundversorgung in Miltenberg und Umgebung</h1>
              <p className="hero-provider">{SITE.name}</p>
              <p className="lede">
                Fachgerechte Wundversorgung bei Ihnen zu Hause – persönlich, zuverlässig und nach
                ärztlicher Verordnung.
              </p>
              <p className="hero-summary">
                Privatleistung für zu Hause · <strong>{SITE.region}</strong> · Termine nach
                Vereinbarung
              </p>
              <CtaActions />
              <p className="hero-direct">
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
              <p className="note">
                Termine nach Vereinbarung. Bei akuten oder lebensbedrohlichen Notfällen wenden Sie
                sich bitte an den Notruf 112 oder den ärztlichen Bereitschaftsdienst 116 117.
              </p>
            </div>
            <figure className="portrait-card portrait-card--editorial">
              <div className="portrait-frame">
                <img
                  src={withBasePath("/images/kerstin-portrait.jpg")}
                  alt="Porträt von Kerstin Schork, examinierte Altenpflegefachkraft und Wundexpertin"
                  width={864}
                  height={1152}
                  decoding="sync"
                />
              </div>
              <figcaption className="portrait-caption">
                <span>Kerstin Schork</span>
                <span>Wundexpertin ICW</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="trust-band trust-band--editorial" aria-label="Haltung und Qualifikation">
          <div className="wrap trust">
            <article>
              <p className="trust-title">Altenpflegerin</p>
              <p>Staatlich anerkannt, Regierung von Unterfranken, 31.08.2022.</p>
            </article>
            <article>
              <p className="trust-title">Wundexpertin ICW</p>
              <p>PersCert TÜV, bestanden am 27.03.2025, gültig bis 26.03.2030.</p>
            </article>
            <article>
              <p className="trust-title">Produktneutral</p>
              <p>Kein Produktverkauf. Empfehlungen folgen dem Befund und der Verordnung.</p>
            </article>
            <article>
              <p className="trust-title">Ärztlich abgestimmt</p>
              <p>Versorgung nur nach Verordnung, mit Dokumentation und Rückmeldung.</p>
            </article>
          </div>
        </section>

        <section className="section" id="fuer-wen">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Für wen</p>
              <h2>Für Menschen zu Hause und ihre Angehörigen.</h2>
              <p>
                Die Versorgung ist privat und persönlich. Ich komme zu Ihnen, höre zu und stimme mich
                mit der behandelnden Praxis ab.
              </p>
            </div>
            <div className="audience">
              <article className="audience-item reveal">
                <h3>Wundversorgung zu Hause</h3>
                <p className="meta">Für Patientinnen und Patienten</p>
                <p>
                  Ich komme zu Ihnen nach Hause und versorge die Wunde fachgerecht – so, wie es Ihr
                  Arzt oder Ihre Ärztin auf dem Rezept vorgeschrieben hat. Zeit zum Zuhören und
                  ruhiges Arbeiten sind dabei selbstverständlich.
                </p>
                <p className="audience-when">
                  Kontakt, wenn eine ärztliche Verordnung vorliegt oder die Praxis eine Versorgung
                  zu Hause plant.
                </p>
              </article>
              <article className="audience-item reveal">
                <h3>Anleitung für Angehörige</h3>
                <p className="meta">Für Familie und Menschen, die mithelfen</p>
                <p>
                  Sie müssen nicht alles allein verstehen: Ich erkläre in alltäglicher Sprache, wie
                  Haut geschützt wird, Verband gewechselt wird oder mit Kompressionsstrümpfen
                  umgegangen wird – Schritt für Schritt.
                </p>
                <p className="audience-when">
                  Kontakt, wenn Sie zu Hause unterstützen und Sicherheit im Alltag brauchen.
                </p>
              </article>
              <article className="audience-item reveal">
                <h3>Abstimmung mit der Praxis</h3>
                <p className="meta">Für Hausarztpraxen und behandelnde Ärztinnen und Ärzte</p>
                <p>
                  Ich arbeite nur mit ärztlicher Verordnung – das heißt: mit einem Rezept und einem
                  Plan der behandelnden Praxis. Den Verlauf dokumentiere ich und gebe Rückmeldung, wenn
                  Sie das wünschen.
                </p>
                <p className="audience-when">
                  Kontakt zur Anfrage oder Koordination einer Hausbesuchsversorgung.
                </p>
              </article>
              <article className="audience-item reveal">
                <h3>Termin vereinbaren</h3>
                <p className="meta">Im Raum Miltenberg und Umgebung</p>
                <p>
                  Sie erreichen mich telefonisch oder per E-Mail. Wir besprechen Ort, Zeiten und ob
                  eine Verordnung bereits da ist. Termine nach Vereinbarung – ohne Notfalldienst.
                </p>
                <p className="audience-when">
                  <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> oder{" "}
                  <a href="/#kontakt">Kontaktformular</a>.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="ueber-mich">
          <div className="wrap about-grid">
            <div className="prose reveal">
              <p className="eyebrow">Über mich</p>
              <h2>Nah am Menschen. Klar in der Sache.</h2>
              <p>
                Ich bin Kerstin Schork, examinierte Altenpflegefachkraft und ICW-zertifizierte
                Wundexpertin. In der Pflege habe ich gelernt, zuzuhören, ruhig zu bleiben und genau
                hinzusehen — gerade dann, wenn eine Wunde den Alltag zu Hause verändert.
              </p>
              <p>
                Die Erlaubnis zur Führung der Berufsbezeichnung Altenpflegerin hat mir die Regierung
                von Unterfranken am 31. August 2022 erteilt. Am 27. März 2025 habe ich die
                Zertifizierung zur Wundexpertin ICW bei PersCert TÜV bestanden. Das Zertifikat ist
                gültig bis 26. März 2030.
              </p>
              <p>
                Meine Arbeit ist produktneutral und unabhängig. Ich verkaufe keine Produkte. Ich
                begleite Menschen im häuslichen Umfeld mit einer Versorgung, die zum Alltag, zur
                Haut und zur ärztlichen Verordnung passt.
              </p>
              <p>
                Die Wundversorgung erfolgt ausschließlich nach ärztlicher Verordnung und Therapieplan.
                Ich dokumentiere den Verlauf klar und gebe der behandelnden Praxis Rückmeldung.
              </p>
              <div className="credential-list">
                <div className="credential">
                  <span>Berufsbezeichnung</span>
                  Altenpflegerin, verliehen in Deutschland durch die Regierung von Unterfranken.
                </div>
                <div className="credential">
                  <span>Zusatzqualifikation</span>
                  Wundexpertin ICW, PersCert TÜV.
                </div>
              </div>
            </div>
            <div className="photo-pair photo-pair--editorial reveal">
              <div className="qualification-panel" aria-label="Qualifikationen und Schwerpunkte">
                <h3 className="qualification-heading">Auf einen Blick</h3>
                <ul className="qualification-list">
                  <li>
                    <strong>Altenpflegerin</strong> – staatlich anerkannt (Regierung von Unterfranken,
                    seit August 2022)
                  </li>
                  <li>
                    <strong>Wundexpertin ICW</strong> – PersCert TÜV (gültig bis März 2030)
                  </li>
                  <li>
                    <strong>Mobile Versorgung</strong> – Hausbesuche im Raum {SITE.region}
                  </li>
                  <li>
                    <strong>Arzt &amp; Angehörige</strong> – Abstimmung mit der behandelnden Praxis,
                    verständliche Anleitung zu Hause
                  </li>
                  <li>
                    <strong>Produktneutral</strong> – kein Verkauf von Wundmaterial
                  </li>
                </ul>
              </div>
              <figure>
                <img
                  src={withBasePath("/images/linen-still-life.jpg")}
                  alt="Leinen, eine ruhige Schale und Salbeiblätter im Tageslicht"
                />
                <figcaption>Ruhig, sorgfältig, ohne Eile.</figcaption>
              </figure>
              <figure>
                <img
                  src={withBasePath("/images/old-town-lane.jpg")}
                  alt="Stille Gasse mit Sandstein und Pflanzen in einer fränkischen Altstadt"
                />
                <figcaption>Zu Hause, im vertrauten Umfeld.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section" id="ablauf">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Ablauf</p>
              <h2>So läuft ein Hausbesuch ab.</h2>
              <p>
                Vom ersten Kontakt bis zur Rückmeldung an die Praxis bleibt der Weg überschaubar.
              </p>
            </div>
            <ol className="journey journey--editorial">
              {[
                [
                  "Kontakt",
                  "Sie rufen unter " +
                    SITE.phoneDisplay +
                    " an oder nutzen das Kontaktformular. Wir klären, wo Sie wohnen, wann ein Besuch passt und ob bereits ein Rezept der Hausarztpraxis vorliegt.",
                ],
                [
                  "Verordnung",
                  "Für die Wundversorgung brauchen Sie ein ärztliches Rezept (ärztliche Verordnung) mit einem Plan, was versorgt werden soll. Ohne Verordnung kann ich keine fachliche Wundversorgung durchführen.",
                ],
                [
                  "Hausbesuch",
                  "Beim ersten Besuch schaue ich die Wunde an, gehe den Therapieplan mit Ihnen durch und dokumentiere mit Ihrer Einwilligung. Ich stimme mich dabei mit der behandelnden Ärztin oder dem behandelnden Arzt ab.",
                ],
                [
                  "Versorgung",
                  "Weitere Termine vereinbaren wir nach Bedarf und nach der Verordnung – Termine nach Vereinbarung. Wenn gewünscht, zeige ich Angehörigen verständlich, wie sie zu Hause unterstützen können.",
                ],
                [
                  "Rückmeldung",
                  "Ich dokumentiere den Verlauf und gebe der Praxis auf Wunsch eine kurze Rückmeldung, damit alle Beteiligten den gleichen Stand haben.",
                ],
              ].map(([title, text], index) => (
                <li className="reveal" key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="privatleistung">
          <div className="wrap">
            <div className="privatleistung-panel reveal">
              <p className="eyebrow">Privatleistung &amp; Abrechnung</p>
              <h2>Transparent vor dem ersten Besuch – ohne Preislisten auf der Website.</h2>
              <ul className="privatleistung-list">
                <li>
                  <strong>Privatleistung / Selbstzahler:</strong> Die Versorgung stelle ich als
                  private Leistung in Rechnung – die Abrechnung erfolgt direkt mit Ihnen, nicht mit
                  der gesetzlichen Krankenkasse.
                </li>
                <li>
                  <strong>Gesetzliche Krankenversicherung:</strong> Eine direkte Abrechnung mit der
                  gesetzlichen Krankenkasse ist nicht möglich.
                </li>
                <li>
                  <strong>Private Versicherung &amp; Beihilfe:</strong> Sie können bei Ihrer
                  Versicherung selbst nachfragen, ob Kosten übernommen werden – eine Erstattung oder
                  ein bestimmter Betrag kann ich nicht zusagen.
                </li>
                <li>
                  <strong>Kosten vor dem Start:</strong> Umfang und Konditionen besprechen wir
                  persönlich und transparent, bevor der erste Hausbesuch stattfindet. Auf der Website
                  stehen keine Euro-Beträge oder Preistabellen.
                </li>
                <li>
                  <strong>Ärztliche Verordnung:</strong> Für die fachliche Wundversorgung ist ein
                  Rezept bzw. eine Heilmittelverordnung Ihrer Ärztin oder Ihres Arztes erforderlich.
                </li>
              </ul>
              <CtaActions className="privatleistung-actions" />
            </div>
          </div>
        </section>

        <section className="section section-alt" id="leistungen">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Leistungen</p>
              <h2>Private Versorgung. Persönlich abgestimmt.</h2>
              <p>
                Privatleistung · Konditionen auf persönliche Anfrage. Den Umfang klären wir im
                Gespräch, bevor der erste Besuch stattfindet.
              </p>
            </div>
            <div className="cards">
              <article className="card reveal">
                <h3>Erstbesuch und Wundassessment</h3>
                <p className="meta">Zu Hause, in Ruhe</p>
                <p>
                  Einschätzung der Wunde, Fotodokumentation mit Einwilligung, Prüfung des
                  Versorgungsplans und Rückmeldung an die Arztpraxis.
                </p>
              </article>
              <article className="card reveal">
                <h3>Weitere Hausbesuche</h3>
                <p className="meta">Nach ärztlicher Verordnung</p>
                <p>
                  Versorgung und strukturierte Verlaufsdokumentation. Ich komme dafür mit dem Auto
                  zu Ihnen.
                </p>
              </article>
              <article className="card reveal">
                <h3>Anleitung für Angehörige</h3>
                <p className="meta">Im Rahmen der Besuche</p>
                <p>
                  Hautschutz, Vorbeugung und sicherer Umgang mit Verband und Kompression —
                  verständlich erklärt für Menschen, die zu Hause mithelfen.
                </p>
              </article>
            </div>
            <p className="price-note reveal">
              <strong>Privatleistung · Konditionen auf persönliche Anfrage.</strong> Einsatzgebiet:
              Miltenberg, Amorbach, Kleinheubach, Bürgstadt und Umgebung.
            </p>
            <p className="boundary reveal">
              Das Angebot richtet sich an Privatpatientinnen und Privatpatienten, Selbstzahlerinnen
              und Selbstzahler sowie PKV-Versicherte. Eine direkte Abrechnung mit der gesetzlichen
              Krankenversicherung ist nicht möglich. Ich stelle keine ärztliche Diagnose und treffe
              keine Therapieentscheidung.
            </p>
          </div>
        </section>

        <section className="section" id="region">
          <div className="wrap region-grid">
            <div className="reveal">
              <p className="eyebrow">Region</p>
              <h2>Zu Hause im Raum Miltenberg und Amorbach.</h2>
              <p>
                Die Hausbesuche finden im Churfranken statt: Miltenberg, Amorbach, Kleinheubach,
                Bürgstadt und Umgebung. Ob ein Ort darüber hinaus möglich ist, klären wir vor dem
                Termin.
              </p>
              <ul className="region-list">
                <li>Miltenberg</li>
                <li>Amorbach</li>
                <li>Kleinheubach</li>
                <li>Bürgstadt</li>
              </ul>
            </div>
            <figure className="region-photo reveal">
              <img
                src={withBasePath("/images/main-valley.jpg")}
                alt="Ruhige Flusslandschaft im Maintal bei warmem Abendlicht"
              />
              <figcaption>Raum Miltenberg, Amorbach und das Maintal</figcaption>
            </figure>
          </div>
        </section>

        <section className="section section-alt" id="fragen">
          <div className="wrap faq-wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Fragen</p>
              <h2>Was vor dem ersten Besuch oft gefragt wird.</h2>
            </div>
            <FaqList items={FAQ_ITEMS} />
          </div>
        </section>

        <section className="section" id="erfahrungen">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Erfahrungsberichte</p>
              <h2>Stimmen aus dem Alltag der Versorgung.</h2>
              <p>
                Allgemeine Rückmeldungen – ohne Krankheits- oder Wunddetails. Veröffentlicht wird
                erst nach Prüfung und nur mit Ihrer Einwilligung.
              </p>
            </div>
            <div className="empty reveal">
              <p>Die ersten Erfahrungsberichte folgen in Kürze. Teilen Sie gerne Ihre Erfahrung.</p>
            </div>
            <div className="form-surface form-card reveal">
              <h3>Erfahrung mitteilen</h3>
              <TestimonialForm />
            </div>
          </div>
        </section>

        <section className="section section-alt" id="kontakt">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Kontakt</p>
              <h2>Schreiben Sie mir. Ich melde mich persönlich.</h2>
            </div>
            <div className="forms">
              <div className="contact-card reveal">
                <h3>{SITE.name}</h3>
                <ul className="contact-list">
                  <li>Raum Miltenberg &amp; Amorbach</li>
                  <li>
                    {SITE.street}
                    <br />
                    {SITE.city}
                  </li>
                  <li>
                    Telefon: <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                  </li>
                  <li>
                    E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </li>
                  <li>
                    <a href={SITE.linkedIn} rel="noopener noreferrer" target="_blank">
                      LinkedIn-Profil
                    </a>
                  </li>
                </ul>
              </div>
              <div className="card reveal">
                <h3>Kontaktanfrage</h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}