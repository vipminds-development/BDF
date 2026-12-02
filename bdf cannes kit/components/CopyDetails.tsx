"use client";

import type { CSSProperties } from "react";
import { Icon } from "./Icons";
import { useToast } from "./Toast";

function copyText(text: string, onDone: () => void) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(onDone);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    onDone();
  } catch {}
  document.body.removeChild(ta);
}

export default function CopyDetails({
  summary,
  text,
  style,
}: {
  summary: string;
  text: string;
  style?: CSSProperties;
}) {
  const showToast = useToast();

  return (
    <details className="more" style={style}>
      <summary>
        {summary}
        <Icon name="chev" size={18} className="chev" color="#7B8194" />
      </summary>
      <div className="body">
        <button className="cp" type="button" onClick={() => copyText(text, showToast)}>
          Copy
        </button>
        <pre>{text}</pre>
      </div>
    </details>
  );
}
