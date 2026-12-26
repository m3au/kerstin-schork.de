import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function LegalShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="legal">
        <div className="wrap legal-copy">
          <p className="eyebrow">Rechtliches</p>
          <h1>{title}</h1>
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}