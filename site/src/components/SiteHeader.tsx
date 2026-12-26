"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { CtaActions } from "@/components/CtaActions";
import { MotionToggle } from "@/components/MotionToggle";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/#ueber-mich", label: "Über mich" },
  { href: "/#ablauf", label: "Ablauf" },
  { href: "/#privatleistung", label: "Privatleistung" },
  { href: "/#fragen", label: "Fragen" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="utility">
        <div className="wrap utility-inner">
          <p className="utility-contact">
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <MotionToggle variant="compact" />
        </div>
      </div>
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            KS
          </span>
          <span>
            <strong>{SITE.name}</strong>
            <span>{SITE.region}</span>
          </span>
        </Link>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls={navId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Menü schließen" : "Menü"}
        </button>
        <nav
          id={navId}
          className={`nav${menuOpen ? " is-open" : ""}`}
          aria-label="Hauptnavigation"
        >
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <a className="nav-phone" href={SITE.phoneHref} onClick={closeMenu}>
            {SITE.phoneDisplay}
          </a>
          <div className="nav-access">
            <MotionToggle variant="default" />
          </div>
          <CtaActions className="nav-cta-group" onNavigate={closeMenu} />
        </nav>
      </div>
    </header>
  );
}