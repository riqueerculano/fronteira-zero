import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { FAQ } from "@/lib/fz-data";
import { Reveal, SectionHead } from "./primitives";

export function FAQSection() {
  return (
    <section id="faq" className="bg-background py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 lg:grid-cols-12 lg:px-10">
        <SectionHead tag="// 08 — Suporte" title="Perguntas frequentes." className="lg:col-span-4" />
        <Reveal className="lg:col-span-7 lg:col-start-6">
          <Accordion.Root type="single" collapsible className="border-t">
            {FAQ.map((f, i) => (
              <Accordion.Item key={f.q} value={`q${i}`} className="border-b">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center gap-5 py-6 text-left">
                    <span className="tag text-primary">0{i + 1}</span>
                    <span className="flex-1 font-display text-lg font-semibold sm:text-xl">{f.q}</span>
                    <Plus className="size-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:text-primary" aria-hidden />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="pb-6 pl-10 font-mono text-sm text-muted-foreground">{f.a}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </section>
  );
}
