import type { Metadata } from "next";
import { Stage } from "@/components/Stage";
import { Masthead } from "@/components/Masthead";
import { DesktopGate } from "@/components/DesktopGate";
import { Tabs, TabPanel } from "@/components/Tabs";
import { Paragraphs } from "@/components/RichText";
import { SpecTable } from "@/components/SpecTable";
import { brandOverview, brandSignature, quickFacts } from "@/lib/content";

export const metadata: Metadata = { title: "Branding – BDF" };

const TABS = [
  { id: "overview", label: "Brand overview" },
  { id: "signature", label: "Brand signature" },
  { id: "facts", label: "Quick facts" },
];

export default function BrandingPage() {
  return (
    <>
      <DesktopGate />
      <Masthead />
      <Stage variant="inner">
        <Tabs items={TABS}>
          <TabPanel id="overview">
            <article className="card">
              <Paragraphs items={brandOverview} />
            </article>
          </TabPanel>

          <TabPanel id="signature">
            <article className="card">
              <Paragraphs items={brandSignature} />
            </article>
          </TabPanel>

          <TabPanel id="facts">
            <article className="card">
              <SpecTable rows={quickFacts} />
            </article>
          </TabPanel>
        </Tabs>
      </Stage>
    </>
  );
}
