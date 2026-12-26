export const SITE = {
  name: "Kerstin Schork",
  role: "Examinierte Altenpflegefachkraft & ICW-zertifizierte Wundexpertin",
  street: "Hauptstraße 238",
  city: "63897 Miltenberg",
  region: "Miltenberg & Umgebung",
  phoneDisplay: "+49 152 24855342",
  phoneHref: "tel:+4915224855342",
  email: "kontakt@kerstin-schork.de",
  domain: "kerstin-schork.de",
  linkedIn: "https://www.linkedin.com/in/kerstin-schork-44b336299",
} as const;

export function sitePublicUrl(): string {
  return "https://kerstin-schork.de/";
}