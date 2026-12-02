/** Assets live on this host. The download proxy refuses every other origin. */
export const CDN_ORIGIN = "https://downloads.vipmindslb.com";

/**
 * Browsers ignore the `download` attribute on cross-origin links, so clicking a
 * CDN asset opens it in the tab — a PDF renders, a PNG displays, an MP4 starts
 * playing — instead of saving it. Only the server hosting the file can force a
 * save, via Content-Disposition.
 *
 * Routing the link through our own origin puts that header back in our hands.
 * Folder links (trailing slash) and anything already local are left alone.
 */
export function toDownloadUrl(href: string): string {
  if (!href.startsWith(CDN_ORIGIN) || href.endsWith("/")) return href;
  return `/api/download?url=${encodeURIComponent(href)}`;
}

/** True for the CDN folder links, which should open rather than download. */
export function isFolderLink(href: string): boolean {
  return href.startsWith(CDN_ORIGIN) && href.endsWith("/");
}
