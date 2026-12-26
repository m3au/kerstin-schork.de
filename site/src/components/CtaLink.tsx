import Link from "next/link";
import type { ReactNode } from "react";

type CtaLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
};

export function CtaLink({ href, className, children, icon, onClick }: CtaLinkProps) {
  const body = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  if (href.startsWith("#") || href.startsWith("/")) {
    return (
      <Link className={className} href={href} onClick={onClick}>
        {body}
      </Link>
    );
  }

  return (
    <a className={className} href={href}>
      {body}
    </a>
  );
}