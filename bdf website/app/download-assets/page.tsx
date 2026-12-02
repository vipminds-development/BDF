import type { Metadata } from "next";
import { Stage } from "@/components/Stage";
import { Masthead } from "@/components/Masthead";
import { DesktopGate } from "@/components/DesktopGate";
import { Tabs, TabPanel } from "@/components/Tabs";
import { DownloadList } from "@/components/DownloadList";
import { brandingAssets, campaignAssets, prAssets } from "@/lib/content";

export const metadata: Metadata = { title: "Download Assets – BDF" };

const TABS = [
  { id: "branding", label: "Branding assets" },
  { id: "campaign", label: "Campaign assets" },
  { id: "pr", label: "PR assets" },
];

export default function DownloadAssetsPage() {
  return (
    <>
      <DesktopGate />
      <Masthead />
      <Stage variant="inner">
        <Tabs items={TABS}>
          <TabPanel id="branding">
            <div className="card card--bare">
              <DownloadList items={brandingAssets} />
            </div>
          </TabPanel>

          <TabPanel id="campaign">
            <div className="card card--bare">
              <DownloadList items={campaignAssets} />
            </div>
          </TabPanel>

          <TabPanel id="pr">
            <div className="card card--bare">
              <DownloadList items={prAssets} />
            </div>
          </TabPanel>
        </Tabs>
      </Stage>
    </>
  );
}
