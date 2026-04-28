"use client"
import { useState } from "react"
import { motion } from "motion/react"
import { Minus, Plus } from "lucide-react"

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "Timelines vary by scope. A landing page typically takes 3-4 days, a marketing site 3-6 weeks, and a custom web app 2-4 months. We'll give you a detailed timeline during our discovery call before any work begins.",
  },
  {
    q: "How much does a project cost?",
    a: "Projects are scoped and priced individually. Landing pages start around $3,000, full marketing sites from $8,000, and custom applications from $20,000. We provide a fixed-price quote upfront - no surprise invoices.",
  },
  {
    q: "What does your development process look like?",
    a: "We follow a four-phase process: Discovery (goals, scope, research), Design (wireframes and UI), Development (build and QA), and Launch (deployment and handoff). You'll have visibility and sign-off at every stage.",
  },
  {
    q: "What technologies do you build with?",
    a: "We primarily build with Next.js, React, TypeScript, and Tailwind CSS on the frontend, and Node.js, PostgreSQL, or headless CMS platforms on the backend. We choose the right stack for your project - not just our favorite one.",
  },
  {
    q: "Can you work with our existing codebase?",
    a: "Yes. We regularly take over legacy projects, perform audits, and add new features to existing codebases. We'll review the code first and flag any risks or refactoring needs before committing to a scope.",
  },
  {
    q: "Do you offer ongoing maintenance and support?",
    a: "Yes. We offer monthly retainer plans covering bug fixes, dependency updates, performance monitoring, and feature additions. Plans start at $500/month and can be cancelled anytime.",
  },
  {
    q: "How do you communicate during a project?",
    a: "You'll have a dedicated Slack channel with your project team, weekly progress updates, and a shared project board (Linear or Notion). We're async-first but always available for calls when needed.",
  },
  {
    q: "Who owns the code when the project is done?",
    a: "You do. Upon final payment, full intellectual property rights transfer to you. We'll also hand off all credentials, repositories, and documentation so you're never dependent on us to keep things running.",
  },
]

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
}

const FAQ = () => {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div className="border-b border-t bg-secondary/30">
      <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
        <p
          className="flex items-center gap-2 text-muted-foreground"
          aria-hidden="true"
        >
          <span className="inline-block w-4 h-px bg-muted-foreground" />
          Questions on mind?
        </p>
        <h4 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-2">
          FAQ
        </h4>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10"
        >
          {faqs.map((faq) => {
            const isOpen = open === faq.q
            return (
              <motion.div
                key={faq.q}
                variants={itemVariants}
                className="border border-muted relative overflow-hidden after:absolute after:top-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : faq.q)}
                  className="flex items-start justify-between w-full text-left p-6 gap-4"
                >
                  <span className="text-white font-semibold text-base sm:text-lg leading-snug">
                    {faq.q}
                  </span>
                  <span className="size-5 grid place-items-center shrink-0 mt-0.5">
                    {isOpen ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

export default FAQ
