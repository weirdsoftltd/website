"use client";

import { Accordion as Base } from "@base-ui/react/accordion";
import { Plus } from "./icons";

type Item = { q: string; a: string };

export function Accordion({ items }: { items: Item[] }) {
  return (
    <Base.Root className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <Base.Item key={item.q}>
          <Base.Header>
            <Base.Trigger className="group flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-ink">
              {item.q}
              <Plus className="shrink-0 text-muted transition-transform duration-200 group-data-panel-open:rotate-45" />
            </Base.Trigger>
          </Base.Header>
          <Base.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
            <p className="max-w-2xl pb-5 text-muted">{item.a}</p>
          </Base.Panel>
        </Base.Item>
      ))}
    </Base.Root>
  );
}
