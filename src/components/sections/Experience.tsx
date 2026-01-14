'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, MapPin, ArrowRight, Briefcase } from 'lucide-react'

interface Experience {
  id: number
  role: string
  company: string
  location: string
  period: string
  type: string
  description: string[]
  technologies: string[]
}

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Senior Full-Stack Developer',
    company: 'Tech Innovations Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    type: 'Full-time',
    description: [
      'Led the development of a SaaS platform serving 100,000+ active users',
      'Architected and implemented microservices using Node.js and TypeScript',
      'Improved application performance by 40% through optimization and caching strategies',
      'Mentored a team of 5 junior developers and established code quality standards',
      'Collaborated with product team to define technical requirements and roadmap',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    company: 'Digital Agency Pro',
    location: 'New York, NY',
    period: '2020 - 2022',
    type: 'Full-time',
    description: [
      'Developed 20+ custom web applications for diverse clients across industries',
      'Implemented responsive designs and ensured cross-browser compatibility',
      'Built RESTful APIs and integrated third-party services and payment gateways',
      'Reduced deployment time by 60% by implementing CI/CD pipelines',
      'Participated in code reviews and contributed to open-source projects',
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Redis', 'Vercel'],
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'Startup Hub',
    location: 'Austin, TX',
    period: '2018 - 2020',
    type: 'Full-time',
    description: [
      'Built responsive and accessible user interfaces for a fintech startup',
      'Collaborated with designers to implement pixel-perfect UI components',
      'Optimized web applications for maximum speed and scalability',
      'Implemented unit and integration tests achieving 90% coverage',
      'Contributed to the development of a design system used across products',
    ],
    technologies: ['React', 'JavaScript', 'CSS3', 'Jest', 'Figma', 'Git'],
  },
  {
    id: 4,
    role: 'Junior Web Developer',
    company: 'Creative Solutions',
    location: 'Remote',
    period: '2017 - 2018',
    type: 'Contract',
    description: [
      'Developed and maintained client websites using HTML, CSS, and JavaScript',
      'Implemented responsive designs for mobile and tablet devices',
      'Fixed bugs and issues reported by QA and users',
      'Learned modern web development practices and frameworks',
      'Collaborated with team members on various client projects',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap', 'WordPress'],
  },
]

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Professional <span className="text-secondary">Journey</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A timeline of my professional experience and the valuable lessons learned along the way.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue via-accent-purple to-transparent transform md:-translate-x-1/2" />

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline marker */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent-blue rounded-full transform -translate-x-1/2 md:-translate-x-1/2 mt-1.5 z-10 ring-4 ring-background">
                  <div className="absolute inset-0 bg-accent-blue/50 rounded-full animate-ping" />
                </div>

                {/* Content */}
                <div className="ml-16 md:ml-0 md:w-1/2 md:px-12">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass rounded-sm p-6 transition-all duration-300 hover:bg-surface/70"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-medium text-white">
                          {experience.role}
                        </h3>
                        <p className="text-accent-blue text-sm mt-1">
                          {experience.company}
                        </p>
                      </div>
                      <span className="px-3 py-1 text-xs bg-white/10 rounded-sm text-secondary">
                        {experience.type}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-secondary">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {experience.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {experience.location}
                      </span>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-6">
                      {experience.description.map((item, i) => (
                        <li key={i} className="flex gap-2 text-secondary text-sm">
                          <ArrowRight size={14} className="flex-shrink-0 mt-1 text-accent-purple" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-surfaceLight rounded-sm text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Briefcase size={18} />
            Download Full Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}

