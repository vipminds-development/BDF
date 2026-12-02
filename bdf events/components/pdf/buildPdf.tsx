import { pdf } from "@react-pdf/renderer";
import EventKitPdf, { registerPdfFonts } from "./EventKitPdf";
import type { EventVars } from "@/lib/eventVars";

export async function buildEventKitPdf(vars: EventVars, checks: Record<string, 1>): Promise<Blob> {
  registerPdfFonts(window.location.origin);
  return pdf(<EventKitPdf vars={vars} checks={checks} />).toBlob();
}
