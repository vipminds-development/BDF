import { CDN_ORIGIN } from "@/lib/download";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Streams one CDN asset back through our own origin with an attachment header,
 * so the browser saves it instead of opening it. The body is piped straight
 * through — nothing is buffered, so a 900 MB film costs no more memory than a
 * 40 KB PDF.
 */
export async function GET(req: Request) {
  const target = new URL(req.url).searchParams.get("url");
  if (!target) return bad("Missing ?url", 400);

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return bad("Malformed ?url", 400);
  }

  // Never a general-purpose proxy: our CDN only.
  if (parsed.origin !== CDN_ORIGIN) return bad("Origin not allowed", 403);

  let upstream: Response;
  try {
    upstream = await fetch(parsed.toString(), { cache: "no-store" });
  } catch (err) {
    console.error("[download]", parsed.href, err);
    return bad(`Could not reach ${parsed.href}`, 502);
  }
  if (!upstream.ok || !upstream.body) {
    return bad(`${parsed.href} returned ${upstream.status}`, 502);
  }

  const name = decodeURIComponent(parsed.pathname.split("/").pop() || "download");
  const headers = new Headers({
    "Content-Type": upstream.headers.get("content-type") ?? "application/octet-stream",
    "Content-Disposition": disposition(name),
  });
  // Pass the length through when upstream gives one, so browsers can show
  // progress rather than an open-ended spinner.
  const length = upstream.headers.get("content-length");
  if (length) headers.set("Content-Length", length);

  return new Response(upstream.body, { headers });
}

/** RFC 5987: an ASCII fallback plus the UTF-8 form, so spaces and accents survive. */
function disposition(name: string) {
  const ascii = name.replace(/[^\x20-\x7e]/g, "_").replace(/"/g, "'");
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(name)}`;
}

function bad(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
