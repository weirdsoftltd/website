"use client"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQ = () => {
  return (
    <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
      <p
        className="text-overline flex items-center gap-2 text-muted-foreground"
        aria-hidden="true"
      >
        <span className="inline-block w-4 h-px bg-muted-foreground" />
        Questions on mind?
      </p>
      <h4 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-2">
        FAQ
      </h4>
      <Accordion
        type="single"
        className="mt-5 grid grid-cols-2 gap-5"
        collapsible
      >
        <AccordionItem value="timeline">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            How long does it take to build a website?
          </AccordionTrigger>
          <AccordionContent>
            Timelines vary by scope. A landing page typically takes 3–4 days, a
            marketing site 3–6 weeks, and a custom web app 2–4 months. We'll
            give you a detailed timeline during our discovery call before any
            work begins.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="cost">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            How much does a project cost?
          </AccordionTrigger>
          <AccordionContent>
            Projects are scoped and priced individually. Landing pages start
            around $3,000, full marketing sites from $8,000, and custom
            applications from $20,000. We provide a fixed-price quote upfront —
            no surprise invoices.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="process">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            What does your development process look like?
          </AccordionTrigger>
          <AccordionContent>
            We follow a four-phase process: Discovery (goals, scope, research),
            Design (wireframes and UI), Development (build and QA), and Launch
            (deployment and handoff). You'll have visibility and sign-off at
            every stage.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="tech">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            What technologies do you build with?
          </AccordionTrigger>
          <AccordionContent>
            We primarily build with Next.js, React, TypeScript, and Tailwind CSS
            on the frontend, and Node.js, PostgreSQL, or headless CMS platforms
            on the backend. We choose the right stack for your project — not
            just our favorite one.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="existing">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            Can you work with our existing codebase?
          </AccordionTrigger>
          <AccordionContent>
            Yes. We regularly take over legacy projects, perform audits, and add
            new features to existing codebases. We'll review the code first and
            flag any risks or refactoring needs before committing to a scope.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="maintenance">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            Do you offer ongoing maintenance and support?
          </AccordionTrigger>
          <AccordionContent>
            Yes. We offer monthly retainer plans covering bug fixes, dependency
            updates, performance monitoring, and feature additions. Plans start
            at $500/month and can be cancelled anytime.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="communication">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            How do you communicate during a project?
          </AccordionTrigger>
          <AccordionContent>
            You'll have a dedicated Slack channel with your project team, weekly
            progress updates, and a shared project board (Linear or Notion).
            We're async-first but always available for calls when needed.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ownership">
          <AccordionTrigger className="text-lg sm:text-2xl text-white font-semibold">
            Who owns the code when the project is done?
          </AccordionTrigger>
          <AccordionContent>
            You do. Upon final payment, full intellectual property rights
            transfer to you. We'll also hand off all credentials, repositories,
            and documentation so you're never dependent on us to keep things
            running.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export default FAQ
