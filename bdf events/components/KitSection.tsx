"use client";

import { Fragment } from "react";
import { useEvent } from "./EventProvider";
import SectionHeader from "./SectionHeader";
import { KIT_TOTAL, WHO_LABEL, ZONES, fillTemplate, type Who } from "@/lib/kit";
import type { EventVars } from "@/lib/eventVars";

function WhoTag({ who }: { who: Who }) {
  return <span className={`who ${who}`}>{WHO_LABEL[who]}</span>;
}

function Filled({ template, vars }: { template: string; vars: EventVars }) {
  return fillTemplate(template, vars).map((part, i) =>
    part.kind === "qty" ? (
      <span key={i} className="qv">
        {part.value}
      </span>
    ) : (
      <Fragment key={i}>{part.value}</Fragment>
    ),
  );
}

export default function KitSection() {
  const { vars, checks, setCheck, resetChecks } = useEvent();
  const done = Object.keys(checks).length;

  return (
    <section id="kit">
      <SectionHeader title="The standard room kit">
        Everything that should be in the room, with who is responsible for it. Tick items off as they are ready. Ticks are saved on this
        device only.
      </SectionHeader>
      <div className="legend">
        <WhoTag who="v" /> designs and delivers <WhoTag who="b" /> arranges on site <WhoTag who="vb" /> shared
      </div>
      <div className="progress">
        <span>
          {done} of {KIT_TOTAL} ready
        </span>
        <div className="bar">
          <i style={{ width: `${(100 * done) / KIT_TOTAL}%` }} />
        </div>
        <button type="button" onClick={resetChecks}>
          Reset
        </button>
      </div>

      {ZONES.map((zone) => (
        <div key={zone.title} className="zone">
          <h3>{zone.title}</h3>
          <div className="items">
            {zone.items.map((item) => (
              <div key={item.id} className="item">
                <input type="checkbox" id={item.id} checked={!!checks[item.id]} onChange={(e) => setCheck(item.id, e.target.checked)} />
                <label htmlFor={item.id}>
                  <b>
                    <Filled template={item.bold} vars={vars} />
                  </b>
                  <Filled template={item.text} vars={vars} />
                </label>
                <WhoTag who={item.who} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
