"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DownloadIcon } from "./Icons";
import { nav, site } from "@/lib/content";
import { toDownloadUrl } from "@/lib/download";

export function Masthead() {
  const pathname = usePathname();

  return (
    <header className="masthead">
      <div className="masthead__bar">
        <Link className="masthead__logo" href="/">
          <Image src="/brand/logo-header.webp" alt="Beirut Duty Free, operated by PAC"
                 width={930} height={239} priority />
        </Link>

        <nav className="masthead__nav">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="masthead__cta" href={toDownloadUrl(site.fullKitHref)} download>
          <span className="masthead__cta-label">Download<br />full kit</span>
          <span className="pill__icon"><DownloadIcon /></span>
        </a>
      </div>
    </header>
  );
}
