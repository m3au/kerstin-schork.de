import Link from "next/link";
import { MotionToggle } from "@/components/MotionToggle";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{SITE.name}</p>
          <p>
            {SITE.role}
            <br />
            {SITE.street}, {SITE.city}
          </p>
          <p>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
        <nav aria-label="Rechtliches und Kontakt">
          <Link href="/impressum/">Impressum</Link>
          <Link href="/datenschutz/">Datenschutz</Link>
          <Link href="/barrierefreiheit/">Barrierefreiheit</Link>
          <a href={SITE.linkedIn} rel="noopener noreferrer" target="_blank">
            LinkedIn-Profil
          </a>
        </nav>
        <MotionToggle />
      </div>
    </footer>
  );
}