import { makeZip, type ZipEntry } from "@/lib/zip";
import { keyVisualAssets } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * One button, three files: the key visuals live on the CDN as separate images,
 * and a browser can only follow one link per click. This pulls them server-side
 * and hands back a single zip — which also sidesteps `download` being ignored
 * on cross-origin links.
 */
export async function GET() {
  const entries: ZipEntry[] = [];

  for (const asset of keyVisualAssets) {
    let res: Response;
    try {
      res = await fetch(asset.href, { cache: "no-store" });
    } catch (err) {
      return fail(`Could not reach ${asset.href}`, err);
    }
    if (!res.ok) return fail(`${asset.href} returned ${res.status}`);

    const name = decodeURIComponent(asset.href.split("/").pop() || `${asset.label}.png`);
    entries.push({ name, data: new Uint8Array(await res.arrayBuffer()) });
  }

  const zip = makeZip(entries);

  return new Response(Buffer.from(zip), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="bdf-key-visuals.zip"',
      "Content-Length": String(zip.length),
    },
  });
}

function fail(message: string, err?: unknown) {
  console.error("[key-visuals]", message, err ?? "");
  return Response.json({ error: message }, { status: 502 });
}
