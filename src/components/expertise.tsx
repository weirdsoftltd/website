"use client"

import { motion } from "motion/react"
import { Layout, Shield, Zap, Palette, Wifi, BarChart3 } from "lucide-react"

const expertiseItems = [
  {
    icon: Zap,
    title: "High Performance",
    description:
      "Lightning fast architectures optimized for core web vitals and user retention.",
  },
  {
    icon: Layout,
    title: "Scalable Systems",
    description:
      "Robust platforms engineered to grow seamlessly with traffic, users, and demand.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Brutalist-inspired interfaces that balance bold aesthetics with intuitive user flows.",
  },
  {
    icon: Shield,
    title: "Secure Infrastructure",
    description:
      "Enterprise-grade security practices protecting data, uptime, and reliability.",
  },
  {
    icon: Wifi,
    title: "API Development",
    description:
      "Fast, documented APIs built for real-world integration and developer experience.",
  },
  {
    icon: BarChart3,
    title: "Performance Optimization",
    description:
      "Deep audit, profiling, and tuning to hit sub-second load times and 95+ Lighthouse.",
  },
]

const stats = [
  { label: "Founded", value: "2022" },
  { label: "Projects", value: "5+" },
  { label: "Uptime", value: "99.9%" },
  { label: "CSAT", value: "100%" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

const Expertise = () => {
  return (
    <div className="border-b border-t">
      <div className="max-w-6xl mx-auto px-5 xl:px-0 py-20">
        <p
          className="text-overline flex items-center gap-2 text-muted-foreground"
          aria-hidden="true"
        >
          <span className="inline-block w-4 h-px bg-muted-foreground" />
          What we do
        </p>

        <h4 className="text-3xl md:text-5xl font-extrabold uppercase text-white mt-2">
          Our Expertise
        </h4>

        <p className="text-muted-foreground text-sm mt-3 max-w-[55ch] leading-relaxed">
          We ship production-grade web apps, dashboards, and design systems.
          Full-stack, performant, and built to last.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-10"
        >
          {expertiseItems.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="group border border-muted relative overflow-hidden p-10 after:absolute after:top-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 hover:bg-muted/20 transition-colors"
            >
              <div className="w-10 h-10 border-2 grid place-items-center group-hover:bg-white group-hover:text-black transition-colors">
                <item.icon className="size-4" />
              </div>

              <p className="uppercase tracking-wide text-white font-bold mt-5 text-sm">
                {item.title}
              </p>
              <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-muted/30"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="py-6 text-center bg-background"
            >
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </p>
              <p className="text-white text-3xl font-bold mt-1.5">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Expertise
