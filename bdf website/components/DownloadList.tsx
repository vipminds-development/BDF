import { Pill } from "./Pill";
import { DownloadIcon } from "./Icons";
import type { DownloadItem } from "@/lib/content";
import { toDownloadUrl, isFolderLink } from "@/lib/download";

export function DownloadList({ items }: { items: DownloadItem[] }) {
  return (
    <div className="dgrid">
      {items.map((item) => (
        // CDN files go through /api/download so they actually save; folder
        // links have nothing to save, so they just open.
        <Pill key={item.label} label={item.label} icon={<DownloadIcon />}
              href={toDownloadUrl(item.href)}
              download={!isFolderLink(item.href)}
              external={isFolderLink(item.href)} />
      ))}
    </div>
  );
}
