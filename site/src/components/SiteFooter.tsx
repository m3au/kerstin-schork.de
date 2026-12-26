import Link from "next/link";
import { MotionToggle } from "@/components/MotionToggle";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer site-footer--editorial">
      <div className="wrap footer-grid footer-grid--editorial">
        <div className="footer-col footer-brand">
          <p className="footer-name">{SITE.name}</p>
          <p className="footer-role">{SITE.role}</p>
          <p className="footer-contact">
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <p className="footer-availability">Termine nach Vereinbarung</p>
        </div>
        <nav className="footer-col footer-nav" aria-label="Rechtliches und Kontakt">
          <p className="footer-col-title">Rechtliches</p>
          <Link href="/impressum/">Impressum</Link>
          <Link href="/datenschutz/">Datenschutz</Link>
          <Link href="/barrierefreiheit/">Barrierefreiheit</Link>
          <a href={SITE.linkedIn} rel="noopener noreferrer" target="_blank">
            LinkedIn-Profil
          </a>
        </nav>
        <div className="footer-col footer-responsible">
          <p className="footer-col-title">Verantwortlich</p>
          <p>
            {SITE.name}
            <br />
            {SITE.street}
            <br />
            {SITE.city}
          </p>
          <p className="footer-note">
            Private mobile Wundversorgung · {SITE.region}
          </p>
        </div>
        <div className="footer-col footer-access">
          <p className="footer-col-title">Darstellung</p>
          <MotionToggle />
        </div>
      </div>
    </footer>
  );
}