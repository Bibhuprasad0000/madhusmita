"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Award, Medal, GraduationCap } from "lucide-react"

const certifications = [
  {
    title: "PG Diploma in Computer Application",
    issuer: "Professional Certification",
    icon: GraduationCap,
    type: "certification",
  },
  {
    title: "HR Workshop",
    issuer: "Bajaj FinServ",
    icon: Award,
    type: "workshop",
  },
  {
    title: "Quiz Competition – World IP Day",
    issuer: "2nd Place",
    icon: Medal,
    type: "achievement",
  },
]

export function CertificationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 bg-secondary/30 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">Recognition</span>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Certifications & <span className="text-primary">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass p-6 rounded-xl text-center group cursor-default"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <cert.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              <span className="inline-block mt-3 text-xs px-3 py-1 rounded-full bg-primary/10 text-primary capitalize">
                {cert.type}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
