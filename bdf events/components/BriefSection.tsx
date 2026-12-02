import SectionHeader from "./SectionHeader";
import { BRIEF_CARDS } from "@/lib/content";

export default function BriefSection() {
  return (
    <section id="brief">
      <SectionHeader title="One message starts everything">
        When an event is confirmed, BDF sends VIPMINDS one email or WhatsApp covering the points below. Ideally five working days ahead. That
        is the whole brief.
      </SectionHeader>
      <div className="grid g3">
        {BRIEF_CARDS.map((c) => (
          <div key={c.title} className={c.hot ? "card hot" : "card"}>
            <h4>{c.title}</h4>
            <p>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
