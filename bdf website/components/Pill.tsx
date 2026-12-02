import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  label: string;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  outline?: boolean;
  download?: boolean;
  external?: boolean;
};

export function Pill({ label, icon, href, onClick, active, outline, download, external }: Props) {
  const className = [
    "pill",
    outline ? "pill--outline" : "",
    active ? "is-active" : "",
  ].filter(Boolean).join(" ");

  const inner = (
    <>
      <span className="pill__label">{label}</span>
      <span className="pill__icon">{icon}</span>
    </>
  );

  if (href) {
    // Downloads and external links need a plain anchor, not the router.
    if (download || external) {
      return (
        <a className={className} href={href} download={download || undefined}
           target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined}>
          {inner}
        </a>
      );
    }
    return <Link className={className} href={href}>{inner}</Link>;
  }

  return <button type="button" className={className} onClick={onClick}>{inner}</button>;
}
