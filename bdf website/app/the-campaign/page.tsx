import type { Metadata } from "next";
import { Stage } from "@/components/Stage";
import { Masthead } from "@/components/Masthead";
import { DesktopGate } from "@/components/DesktopGate";
import { Tabs, TabPanel } from "@/components/Tabs";
import { Paragraphs } from "@/components/RichText";
import { SpecTable } from "@/components/SpecTable";
import { FilmButtons } from "@/components/FilmLightbox";
import { campaignOverview, campaignFacts, campaignCredits, films } from "@/lib/content";

export const metadata: Metadata = { title: "The Campaign – BDF" };

const TABS = [
  { id: "overview", label: "Campaign overview" },
  { id: "film", label: "Watch the film" },
  { id: "facts", label: "Campaign fact sheet" },
  { id: "credits", label: "Campaign credits" },
];

export default function CampaignPage() {
  return (
    <>
      <DesktopGate />
      <Masthead />
      <Stage variant="campaign">
        <Tabs items={TABS}>
          <TabPanel id="overview">
            <article className="card">
              <Paragraphs items={campaignOverview} />
            </article>
          </TabPanel>

          <TabPanel id="film">
            <article className="card card--bare">
              <div className="filmcta">
                <FilmButtons items={films} fullPage />
              </div>
            </article>
          </TabPanel>

          <TabPanel id="facts">
            <article className="card">
              <SpecTable rows={campaignFacts} />
            </article>
          </TabPanel>

          <TabPanel id="credits">
            <article className="card">
              <SpecTable rows={campaignCredits} />
            </article>
          </TabPanel>
        </Tabs>
      </Stage>
    </>
  );
}
