import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowUpRight } from "./icons";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg" | "icon";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none transition-colors duration-200";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-bg hover:bg-ink/85",
  secondary: "border border-line bg-surface text-ink hover:border-ink/25",
  ghost: "text-ink hover:bg-ink/5",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-[15px]",
  /* square, for icon-only buttons (menu, close) */
  icon: "size-11",
};

/* Shared by links and Base UI triggers so every button looks the same. */
export function buttonClass(variant: Variant = "primary", size: Size = "md") {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: Variant;
  size?: Size;
};

/* Base UI says links must stay <a>, so link-buttons are styled anchors.
   External hrefs open in a new tab and get an arrow. */
export function ButtonLink({
  href,
  variant,
  size,
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  const cls = `${buttonClass(variant, size)} ${className}`;
  if (/^https?:/.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        {...rest}
      >
        {children}
        <ArrowUpRight />
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
