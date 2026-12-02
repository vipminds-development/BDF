"use client";

import { useEvent } from "./EventProvider";
import SectionHeader from "./SectionHeader";
import { EVENT_FIELDS, QTY_FIELDS } from "@/lib/eventVars";

export default function SetupSection() {
  const { vars, setVar } = useEvent();

  return (
    <section id="setup">
      <SectionHeader title="This event">
        Fill in the event once. The dates below, the quantities in the kit and the timing all follow from it. Values are saved on this
        device.
      </SectionHeader>
      <div className="form">
        {EVENT_FIELDS.map((f) => (
          <div key={f.id} className={f.wide ? "f wide" : "f"}>
            <label htmlFor={f.id}>{f.label}</label>
            <input id={f.id} type={f.type} min={f.min} value={vars[f.id]} onChange={(e) => setVar(f.id, e.target.value)} />
          </div>
        ))}
      </div>
      <h3 style={{ marginTop: 34 }}>Quantities for this event</h3>
      <div className="qty">
        {QTY_FIELDS.map((q) => (
          <div key={q.id} className="q">
            <label htmlFor={q.id}>{q.label}</label>
            <input id={q.id} type="number" min={0} value={vars[q.id]} onChange={(e) => setVar(q.id, e.target.value)} />
          </div>
        ))}
      </div>
    </section>
  );
}
