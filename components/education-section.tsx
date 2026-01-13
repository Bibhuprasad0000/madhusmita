"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Award } from "lucide-react"

const education = [
  {
    degree: "Master of Business Administration",
    major: "HR Major, Marketing Minor",
    institution: "Odisha University of Technology and Research",
    grade: "CGPA: 8.70",
    year: "2023-2025",
  },
  {
    degree: "Bachelor of Science",
    major: "Zoology (Honours)",
    institution: "Paradip Degree College",
    grade: "77.30%",
    year: "2019-2022",
  },
  {
    degree: "Higher Secondary",
    major: "Science",
    institution: "Shailabala Women's College",
    grade: "",
    year: "2017-2019",
  },
  {
    degree: "Secondary Education",
    major: "",
    institution: "Port Trust High School",
    grade: "",
    year: "2017",
  },
]

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="py-24 bg-secondary/30 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            Academic Background
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Education & <span className="text-primary">Qualifications</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree + edu.institution}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ x: 10 }}
              className="glass p-6 rounded-xl flex flex-col md:flex-row md:items-center gap-4"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-1">
                  <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                  <span className="text-sm text-primary font-medium">{edu.year}</span>
                </div>
                {edu.major && <p className="text-primary/80 text-sm mb-1">{edu.major}</p>}
                <p className="text-muted-foreground text-sm">{edu.institution}</p>
              </div>
              {edu.grade && (
                <div className="flex items-center gap-2 md:ml-auto shrink-0">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">{edu.grade}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
