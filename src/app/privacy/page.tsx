"use client"

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect information you provide directly — name, email, and message content when you contact us. We also collect standard web analytics data (page views, referral source, browser info) via cookies and similar technologies to improve our site.",
  },
  {
    title: "How We Use Your Information",
    content:
      "We use your information to respond to inquiries, improve our website, and send occasional updates if you've opted in. We never sell your personal data to third parties.",
  },
  {
    title: "Data Storage & Security",
    content:
      "Your data is stored on secure servers within the UK/EU. We implement industry-standard security measures including encryption in transit and at rest. We retain contact form data for 12 months unless otherwise requested.",
  },
  {
    title: "Cookies",
    content:
      "Our site uses minimal cookies for essential functionality and basic analytics. You can control cookie preferences through your browser settings. We do not use tracking cookies or third-party ad cookies.",
  },
  {
    title: "Third-Party Services",
    content:
      "We use select third-party services for hosting (Vercel), analytics, and email. Each provider is vetted for GDPR compliance and data protection adequacy. We share only the minimum data necessary for these services to function.",
  },
  {
    title: "Your Rights",
    content:
      "Under UK GDPR, you have the right to access, correct, delete, or port your personal data. You may also withdraw consent at any time. To exercise these rights, email hello@weirdsoft.co.uk — we respond within 30 days.",
  },
  {
    title: "Changes to This Policy",
    content:
      "We may update this policy periodically. Material changes will be announced via our website. Continued use of the site after changes constitutes acceptance of the updated policy.",
  },
]

const PrivacyPage = () => {
  return (
    <div>
      <div className="border-b">
        <div className="max-w-3xl mx-auto px-5 xl:px-0 py-20">
          <p
            className="flex items-center gap-2 text-muted-foreground"
            aria-hidden="true"
          >
            <span className="inline-block w-4 h-px bg-muted-foreground" />
            Legals
          </p>
          <h1 className="text-3xl md:text-6xl font-extrabold uppercase text-white mt-2">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mt-3 text-sm">
            Last updated: April 2026
          </p>
          <p className="max-w-[50ch] text-muted-foreground mt-5 font-light">
            We take your privacy seriously. This policy explains what data we
            collect, why we collect it, and your rights under UK GDPR.
          </p>
        </div>
      </div>

      <div className="border-b">
        <div className="max-w-3xl mx-auto px-5 xl:px-0 py-20 space-y-16">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl md:text-2xl font-bold uppercase text-white">
                {s.title}
              </h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">
                {s.content}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PrivacyPage
