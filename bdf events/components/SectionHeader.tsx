export default function SectionHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="sh">
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
