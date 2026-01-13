"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, Calendar } from "lucide-react"

const experiences = [
  {
    title: "HR & Admin Intern",
    company: "Bitflow IT Consulting India Pvt Ltd",
    period: "Recent",
    description:
      "Managed HR administrative tasks, supported recruitment processes, and assisted in employee onboarding and documentation.",
    skills: ["HR Administration", "Recruitment Support", "Onboarding"],
  },
  {
    title: "Management Trainee – HR",
    company: "Diverse Solutions Pvt. Ltd.",
    period: "2023",
    description:
      "Gained comprehensive exposure to HR operations including talent acquisition, employee relations, and performance management systems.",
    skills: ["Talent Acquisition", "Employee Relations", "Performance Management"],
  },
  {
    title: "HR Intern",
    company: "Paradip Port Authority",
    period: "2022",
    description:
      "Conducted research on recruitment and selection processes, analyzed HR policies, and contributed to workforce planning initiatives.",
    skills: ["Recruitment Research", "Policy Analysis", "Workforce Planning"],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">Career Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Professional <span className="text-primary">Experience</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative mb-12 md:w-1/2 ${
                index % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
              } pl-8 md:pl-0`}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.3, delay: index * 0.2 + 0.2 }}
                className={`absolute w-4 h-4 rounded-full bg-primary border-4 border-background top-1 ${
                  index % 2 === 0 ? "left-0 md:left-auto md:-right-2" : "left-0 md:-left-2"
                } transform md:translate-x-0 -translate-x-1/2`}
              />

              <motion.div whileHover={{ y: -5 }} className="glass p-6 rounded-xl">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">{exp.period}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Building2 className="w-4 h-4" />
                  <span className="text-sm">{exp.company}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
