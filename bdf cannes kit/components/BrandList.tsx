"use client";

import { useEffect, useState } from "react";
import { brands } from "@/lib/brands";
import { Icon } from "./Icons";

const STORAGE_KEY = "bdf-cannes-met";

const FILTERS = [
  { f: "all", label: "All" },
  { f: "t1", label: "Top" },
  { f: "spirits", label: "Spirits" },
  { f: "beauty", label: "Beauty" },
  { f: "food", label: "Sweets" },
  { f: "other", label: "Other" },
] as const;

type Filter = (typeof FILTERS)[number]["f"];

// Ids follow each brand's position in the full list, so saved ticks survive filtering.
const indexed = brands.map((b, i) => ({ ...b, id: `b${i}` }));

export default function BrandList() {
  const [filter, setFilter] = useState<Filter>("all");
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
    } catch {}
  }, []);

  function toggle(id: string, checked: boolean) {
    const next = { ...done, [id]: checked };
    setDone(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  const rows = indexed.filter((b) => filter === "all" || b.t === filter || b.c === filter);
  const met = Object.values(done).filter(Boolean).length;

  return (
    <>
      <div className="tabs" role="group" aria-label="Filter">
        {FILTERS.map(({ f, label }) => (
          <button
            key={f}
            type="button"
            className="tab"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="count">
        {rows.length} shown · {met} seen
      </div>
      <div>
        {rows.map((b) => (
          <details key={b.id} className={`brand${done[b.id] ? " done" : ""}`}>
            <summary>
              <input
                type="checkbox"
                id={b.id}
                checked={!!done[b.id]}
                aria-label={`Seen: ${b.n}`}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => toggle(b.id, e.target.checked)}
              />
              <div>
                <div className="nm">
                  {b.n}
                  {b.t === "t1" && <span className="star">★</span>}
                </div>
                <div className="pf">{b.p}</div>
              </div>
              <Icon name="chev" size={18} className="chev" />
            </summary>
            <div className="ask">{b.a}</div>
          </details>
        ))}
      </div>
    </>
  );
}
