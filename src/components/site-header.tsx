"use client";

import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { company, nav } from "@/content/site";
import { buttonClass } from "./ui/button";
import { Close, Menu } from "./ui/icons";
import { Logo } from "./ui/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-10 bg-bg/85 backdrop-blur">
      <div className="page-wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label={`${company.name} home`} className="text-xl">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:bg-ink/5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger
            className={`${buttonClass("ghost", "icon")} -mr-2 sm:hidden`}
            aria-label="Open menu"
          >
            <Menu />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 bg-ink/20 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute" />
            <Dialog.Popup className="fixed inset-x-3 top-3 rounded-lg border border-line bg-surface p-4 shadow-lg transition-[opacity,translate] duration-200 ease-out data-ending-style:-translate-y-2 data-ending-style:opacity-0 data-starting-style:-translate-y-2 data-starting-style:opacity-0">
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-sm font-medium text-muted">
                  Menu
                </Dialog.Title>
                <Dialog.Close
                  className={`${buttonClass("ghost", "icon")} -mr-2`}
                  aria-label="Close menu"
                >
                  <Close />
                </Dialog.Close>
              </div>
              <nav aria-label="Mobile" className="mt-2 flex flex-col">
                {[{ label: "Home", href: "/" }, ...nav].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-line py-3 text-lg font-medium last:border-0"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
