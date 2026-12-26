import { CtaLink } from "@/components/CtaLink";
import { IconEnvelope, IconPhone } from "@/components/icons";
import { SITE } from "@/lib/site";

type CtaActionsProps = {
  className?: string;
  onNavigate?: () => void;
};

/** Primary phone + secondary contact form — consistent site-wide. */
export function CtaActions({ className = "hero-actions", onNavigate }: CtaActionsProps) {
  return (
    <div className={className}>
      <CtaLink
        className="btn btn-primary"
        href={SITE.phoneHref}
        icon={<IconPhone className="btn-icon" />}
        onClick={onNavigate}
      >
        Jetzt anrufen
      </CtaLink>
      <CtaLink
        className="btn btn-secondary"
        href="/#kontakt"
        icon={<IconEnvelope className="btn-icon" />}
        onClick={onNavigate}
      >
        Kontakt aufnehmen
      </CtaLink>
    </div>
  );
}