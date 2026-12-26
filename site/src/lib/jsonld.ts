import { FAQ_ITEMS } from "@/content/faq";
import { withBasePath } from "@/lib/paths";
import { SITE, sitePublicUrl } from "@/lib/site";

/** Service-area address for schema — no private street in structured data. */
export const SERVICE_AREA_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Miltenberg",
  addressRegion: "BY",
  addressCountry: "DE",
} as const;

export function homePageJsonLd(): Record<string, unknown> {
  const url = sitePublicUrl();
  const image = `https://${SITE.domain}${withBasePath("/images/kerstin-portrait.jpg")}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: SITE.name,
        inLanguage: "de-DE",
        description:
          "Mobile private Wundberatung und Wundversorgung im Landkreis Miltenberg und Churfranken — Mobile Wundberatung Miltenberg & Umgebung.",
        publisher: { "@id": `${url}#business` },
      },
      {
        "@type": ["MedicalBusiness", "LocalBusiness"],
        "@id": `${url}#business`,
        name: SITE.name,
        description:
          "Mobile private Wundversorgung und produktneutrale Wundberatung im Raum Miltenberg, Amorbach und Landkreis Miltenberg.",
        url,
        telephone: SITE.phoneDisplay,
        email: SITE.email,
        image,
        address: { ...SERVICE_AREA_ADDRESS },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Landkreis Miltenberg" },
          { "@type": "City", name: "Miltenberg" },
          { "@type": "City", name: "Amorbach" },
          { "@type": "City", name: "Kleinheubach" },
          { "@type": "City", name: "Bürgstadt" },
          { "@type": "Place", name: "Churfranken" },
        ],
        sameAs: [SITE.linkedIn],
        knowsLanguage: "de",
        availableLanguage: "de",
      },
      {
        "@type": "Person",
        "@id": `${url}#person`,
        name: SITE.name,
        jobTitle: SITE.role,
        url,
        worksFor: { "@id": `${url}#business` },
        sameAs: [SITE.linkedIn],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}