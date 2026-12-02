"use client";

import { useState } from "react";
import { useEvent } from "./EventProvider";

/** The branded PDF export is built but hidden for now. Set to true to show the button. */
const SHOW_PRINT_BUTTON = false;

const NAV = [
  { href: "#setup", label: "Event" },
  { href: "#brief", label: "Brief" },
  { href: "#kit", label: "Room kit" },
  { href: "#assets", label: "Assets" },
  { href: "#day", label: "On the day" },
  { href: "#timing", label: "Timing" },
];

export default function TopBar() {
  const { vars, checks } = useEvent();
  const [busy, setBusy] = useState(false);

  async function openPdf() {
    // Open the tab synchronously so the browser doesn't treat it as a pop-up.
    const tab = window.open("", "_blank");
    tab?.document.write("<title>Preparing PDF…</title><p style='font-family:sans-serif;color:#6E7C88;padding:24px'>Preparing the event kit PDF…</p>");
    setBusy(true);
    try {
      const { buildEventKitPdf } = await import("./pdf/buildPdf");
      const url = URL.createObjectURL(await buildEventKitPdf(vars, checks));
      if (tab) {
        tab.location.href = url;
      } else {
        const a = document.createElement("a");
        a.href = url;
        a.download = `BDF Event Kit - ${vars.evName || "Event"}.pdf`;
        a.click();
      }
    } catch (err) {
      console.error(err);
      tab?.close();
      alert("Sorry, the PDF could not be created.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="top">
      <div className="wrap">
        <a className="wm" href="#top">
          VIP<span>MINDS</span>
        </a>
        <nav className="nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        {SHOW_PRINT_BUTTON && (
          <button className="cta" type="button" onClick={openPdf} disabled={busy}>
            {busy ? "Preparing…" : "Print checklist"}
          </button>
        )}
      </div>
    </div>
  );
}
