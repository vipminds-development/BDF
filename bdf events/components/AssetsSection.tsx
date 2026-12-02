import SectionHeader from "./SectionHeader";
import { ASSET_ROWS } from "@/lib/content";

export default function AssetsSection() {
  return (
    <section id="assets">
      <SectionHeader title="What VIPMINDS delivers every time">
        All of it comes from the same master templates. Only the partner logo, the title, the date and the names change from one event to the
        next.
      </SectionHeader>
      <div className="scroll">
        <table className="tbl">
          <thead>
            <tr>
              <th>Item</th>
              <th>Format</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {ASSET_ROWS.map(([item, format, note]) => (
              <tr key={item}>
                <td>{item}</td>
                <td>{format}</td>
                <td>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
