import type { ReactNode } from "react";

export function Stage({
  variant,
  children,
}: {
  variant: "landing" | "inner" | "campaign";
  children: ReactNode;
}) {
  return (
    <main className={`stage stage--${variant}`}>
      <div className="shell">{children}</div>
    </main>
  );
}
