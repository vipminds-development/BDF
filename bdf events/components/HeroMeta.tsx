"use client";

import { useEvent } from "./EventProvider";
import { eventStart, fmtDate, fmtTime } from "@/lib/eventVars";

export default function HeroMeta() {
  const { vars } = useEvent();
  const E = eventStart(vars);

  return (
    <div className="meta">
      <div>
        <small>Current event</small>
        <b>{vars.evName || "Event"}</b>
      </div>
      <div>
        <small>When</small>
        <b>{E ? `${fmtDate(E)}, ${fmtTime(E)}` : "Date to confirm"}</b>
      </div>
      <div>
        <small>Where</small>
        <b>{vars.evVenue || "BDF"}</b>
      </div>
      <div>
        <small>Prepared by</small>
        <b>VIPMINDS, AOR for Beirut Duty Free</b>
      </div>
    </div>
  );
}
