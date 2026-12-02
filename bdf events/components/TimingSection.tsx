"use client";

import { useEffect, useRef } from "react";
import { useEvent } from "./EventProvider";
import SectionHeader from "./SectionHeader";
import { eventStart } from "@/lib/eventVars";
import { STEPS, toLocal, type Step } from "@/lib/timeline";

/**
 * Listens to the native `change` event (fired when a date is committed) rather than React's
 * per-keystroke onChange, so half-typed dates don't reshuffle the whole chain.
 */
function MilestoneInput({ step, value, onCommit }: { step: Step; value: string; onCommit: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const commit = useRef(onCommit);

  useEffect(() => {
    commit.current = onCommit;
  });

  // Re-sync on every render too: a committed date may snap back to its fixed time (e.g. 11:00am).
  useEffect(() => {
    if (ref.current) ref.current.value = value;
  });

  useEffect(() => {
    const input = ref.current!;
    const handler = () => input.value && commit.current(input.value);
    input.addEventListener("change", handler);
    return () => input.removeEventListener("change", handler);
  }, []);

  return <input ref={ref} type="datetime-local" className="tli" id={`tl_${step.key}`} defaultValue={value} />;
}

export default function TimingSection() {
  const { vars, setVars } = useEvent();
  const E = eventStart(vars);

  function onCommit(step: Step, v: string) {
    const picked = new Date(v);
    if (isNaN(picked.getTime())) return;
    const next = toLocal(step.back(picked, eventStart(vars) ?? picked));
    setVars({ evDate: next.slice(0, 10), evTime: next.slice(11, 16) });
  }

  return (
    <section id="timing">
      <SectionHeader title="Timing">
        Every date is fillable. The interval between milestones is fixed, so changing one date moves the whole chain with it, including the
        event date at the top of the page.
      </SectionHeader>
      <div className="scroll">
        <table className="tbl">
          <thead>
            <tr>
              <th>Date and time</th>
              <th>Milestone</th>
              <th>Fixed interval</th>
              <th>Who</th>
            </tr>
          </thead>
          <tbody>
            {STEPS.map((step) => (
              <tr key={step.key} className={step.anchor ? "ev" : undefined}>
                <td>
                  <MilestoneInput step={step} value={E ? toLocal(step.fwd(E)) : ""} onCommit={(v) => onCommit(step, v)} />
                </td>
                <td>{step.anchor ? <strong>{step.milestone}</strong> : step.milestone}</td>
                <td>{step.interval}</td>
                <td>{step.who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
