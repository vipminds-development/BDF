import { DownloadIcon } from "./Icons";

export function DownloadButton({ href, label = "Download PDF" }: { href: string; label?: string }) {
  return (
    <a className="dl" href={href} download>
      {label}
      <span className="dl__icon"><DownloadIcon strokeWidth={3} /></span>
    </a>
  );
}
