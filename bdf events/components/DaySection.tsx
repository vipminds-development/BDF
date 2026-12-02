import SectionHeader from "./SectionHeader";
import { AFTER_EVENT, PHOTO_RULES, SHOTS } from "@/lib/content";

export default function DaySection() {
  return (
    <section id="day">
      <SectionHeader title="On the day">
        Set-up is finished two hours before the start. One person from BDF and one from VIPMINDS check the room together, then the
        photographer takes over.
      </SectionHeader>
      <div className="grid g4">
        {SHOTS.map((s, i) => (
          <div key={s.title} className="card">
            <div className="n">{i + 1}</div>
            <h4>{s.title}</h4>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
      <div className="grid g2" style={{ marginTop: 18 }}>
        <div className="card hot">
          <h4>Two rules that make the photos work</h4>
          <ul>
            {PHOTO_RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h4>After the event</h4>
          <ul>
            {AFTER_EVENT.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
