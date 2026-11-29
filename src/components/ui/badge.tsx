import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-6 items-center rounded-md border border-line bg-subtle px-2.5 text-xs font-medium text-muted">
      {children}
    </span>
  );
}
