import type { SpecRow } from "@/lib/content";

export function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <table className="spec">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th>{row.label}</th>
            <td>
              {row.values.map((value, i) => {
                if (typeof value === "string") return <span key={i}>{value}</span>;
                if (value.href) {
                  return (
                    <span key={i}>
                      <a href={value.href} target="_blank" rel="noopener">{value.text}</a>
                    </span>
                  );
                }
                return <span key={i}>{value.underline ? <u>{value.text}</u> : value.text}</span>;
              })}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
