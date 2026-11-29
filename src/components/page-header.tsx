import type { ReactNode } from "react";

/* Title block at the top of every inner page. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="page-wrap flex flex-col gap-5 pt-16 pb-12 sm:pt-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="max-w-3xl text-title font-semibold sm:text-5xl sm:leading-[1.05] sm:tracking-[-0.03em]">
        {title}
      </h1>
      {children && (
        <div className="max-w-2xl text-lg text-muted">{children}</div>
      )}
    </div>
  );
}
