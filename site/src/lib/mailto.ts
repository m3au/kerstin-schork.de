import { SITE } from "@/lib/site";

/** Static export uses mailto for contact (no server endpoint on GitHub Pages). */
export const USE_MAILTO_CONTACT = true;

export function buildMailto(subject: string, body: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}