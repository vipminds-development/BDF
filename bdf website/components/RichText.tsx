import { Fragment } from "react";

/**
 * Renders the *asterisk* emphasis used in lib/content.ts as <em>.
 * Keeps the copy readable as plain strings in the content file.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

export function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((p, i) => (
        <p key={i}><RichText text={p} /></p>
      ))}
    </>
  );
}
