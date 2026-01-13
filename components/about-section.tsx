"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Briefcase, Users, Target } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "MBA Graduate",
    description: "HR Major, Marketing Minor",
  },
  {
    icon: Briefcase,
    title: "HR Professional",
    description: "Recruitment & Admin",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Cross-functional collaboration",
  },
  {
    icon: Target,
    title: "Goal Oriented",
    description: "Results-driven approach",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">About Me</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
            Passionate About <span className="text-primary">People & Growth</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            I am an MBA graduate with a major in Human Resources and a minor in Marketing, driven by a deep passion for
            building positive workplace cultures and driving organizational success. My expertise lies in recruitment
            strategy, employee engagement, and talent development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-xl text-center group cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
