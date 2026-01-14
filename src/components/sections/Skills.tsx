'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { 
  Layout, 
  Server, 
  Cloud, 
  Terminal, 
  CheckCircle2
} from 'lucide-react'

interface SkillCategory {
  name: string
  icon: React.ElementType
  skills: string[]
  color: string
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    icon: Layout,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Redux', 'Jest'],
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    name: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express', 'NestJS', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL'],
    color: 'from-green-500/20 to-emerald-500/20',
  },
  {
    name: 'DevOps',
    icon: Cloud,
    skills: ['Docker', 'Kubernetes', 'AWS', 'Vercel', 'CI/CD', 'GitHub Actions', 'Terraform', 'Nginx'],
    color: 'from-purple-500/20 to-pink-500/20',
  },
  {
    name: 'Tools',
    icon: Terminal,
    skills: ['Git', 'VS Code', 'Postman', 'Figma', 'Notion', 'Jira', 'Slack', 'Zoom'],
    color: 'from-orange-500/20 to-amber-500/20',
  },
]

const tools = [
  { name: 'VS Code', icon: '💻' },
  { name: 'Git', icon: '🔀' },
  { name: 'Figma', icon: '🎨' },
  { name: 'Docker', icon: '🐳' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Redis', icon: '🔴' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Vercel', icon: '▲' },
  { name: 'Next.js', icon: '⬛' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
]

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const progressBars = skillCategories.map((_, index) => {
    return useTransform(scrollYProgress, 
      [0.2 + index * 0.1, 0.6 + index * 0.1], 
      ['0%', '100%']
    )
  })

  return (
    <section
      ref={containerRef}
      id="skills"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/50 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Skills & <span className="text-secondary">Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A comprehensive toolkit for building modern, scalable, and performant web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-sm overflow-hidden"
            >
              {/* Category Header */}
              <div className={`p-6 bg-gradient-to-r ${category.color} border-b border-white/5`}>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-sm">
                    <category.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-white">{category.name}</h3>
                </div>
              </div>

              {/* Skills List */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 + skillIndex * 0.05 }}
                      className="flex items-center gap-2 text-secondary"
                    >
                      <CheckCircle2 size={14} className="text-accent-blue" />
                      <span className="text-sm">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-center text-lg font-medium text-white mb-8">
            Technologies I Work With
          </h3>
          <div className="relative overflow-hidden">
            <motion.div
              animate={{ x: [0, -50 * tools.length] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="flex gap-8"
            >
              {[...tools, ...tools, ...tools].map((tool, index) => (
                <div
                  key={`${tool.name}-${index}`}
                  className="flex-shrink-0 flex flex-col items-center gap-2 p-4 bg-surfaceLight/50 rounded-sm border border-white/5 hover:border-white/20 transition-colors group"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                    {tool.icon}
                  </span>
                  <span className="text-xs text-secondary group-hover:text-white transition-colors">
                    {tool.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Proficiency Bars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-20"
        >
          <h3 className="text-xl font-medium text-white mb-8 text-center">Proficiency</h3>
          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              { name: 'Frontend Development', level: 95 },
              { name: 'Backend Development', level: 85 },
              { name: 'UI/UX Design', level: 80 },
              { name: 'DevOps & Deployment', level: 75 },
              { name: 'Database Design', level: 85 },
            ].map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white">{skill.name}</span>
                  <span className="text-secondary">{skill.level}%</span>
                </div>
                <div className="h-1 bg-surfaceLight rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

