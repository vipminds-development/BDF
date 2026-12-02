"use client";

import { useState } from "react";
import { Pill } from "./Pill";
import { ArrowIcon } from "./Icons";
import { DownloadList } from "./DownloadList";
import { keyVisualAssets, videoAssets } from "@/lib/content";

const GROUPS = [
  { id: "visuals", label: "Key visuals", items: keyVisualAssets },
  { id: "videos", label: "Videos", items: videoAssets },
];

export function CampaignAssets() {
  const [active, setActive] = useState(GROUPS[0].id);
  const group = GROUPS.find((g) => g.id === active) ?? GROUPS[0];

  return (
    <div className="dcols">
      <div className="dgrid dcols__rail">
        {GROUPS.map((g) => (
          <Pill key={g.id} label={g.label} icon={<ArrowIcon />}
                active={g.id === active} onClick={() => setActive(g.id)} />
        ))}
      </div>
      <div className="dcols__body">
        <DownloadList items={group.items} />
      </div>
    </div>
  );
}
