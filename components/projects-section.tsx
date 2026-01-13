"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, FolderOpen } from "lucide-react"

const projects = [
  {
    title: "Women Empowerment through Business Leadership",
    description:
      "Research project exploring the impact of women in leadership roles on business outcomes and organizational culture.",
    tags: ["Research", "Leadership", "Diversity"],
  },
  {
    title: "Female Shopping Behavior in E-Commerce",
    description: "Analysis of consumer behavior patterns and decision-making processes in online shopping platforms.",
    tags: ["Marketing", "Consumer Behavior", "E-Commerce"],
  },
  {
    title: "Recruitment & Selection at Paradip Port Authority",
    description:
      "Comprehensive study on recruitment processes, selection criteria, and best practices in public sector organizations.",
    tags: ["HR", "Recruitment", "Case Study"],
  },
  {
    title: "Impact of Training & Development in IT Sector",
    description:
      "Research on effectiveness of training programs and their influence on employee performance and retention.",
    tags: ["Training", "Development", "IT Sector"],
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">Research Work</span>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Academic <span className="text-primary">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-xl group cursor-default"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <FolderOpen className="w-6 h-6 text-primary" />
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
