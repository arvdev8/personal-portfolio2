'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react'

interface Project {
  id: number
  title: string
  category: string
  description: string
  image: string
  technologies: string[]
  github?: string
  live?: string
  challenge: string
  solution: string
  result: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Dashboard',
    category: 'Full-Stack',
    description: 'A modern, feature-rich e-commerce admin dashboard with real-time analytics and inventory management.',
    image: '/images/project-1.jpg',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    github: 'https://github.com',
    live: 'https://demo.com',
    challenge: 'Building a scalable dashboard that handles large datasets efficiently while maintaining a smooth user experience across all devices.',
    solution: 'Implemented server-side rendering with Next.js, optimized database queries with Prisma, and created a responsive UI with Tailwind CSS.',
    result: 'Reduced page load times by 60%, improved user engagement by 40%, and received positive feedback for the intuitive interface.',
  },
  {
    id: 2,
    title: 'AI-Powered Task Manager',
    category: 'Mobile App',
    description: 'An intelligent task management application that uses AI to prioritize and categorize tasks automatically.',
    image: '/images/project-2.jpg',
    technologies: ['React Native', 'Node.js', 'OpenAI API', 'MongoDB', 'Express'],
    github: 'https://github.com',
    live: 'https://demo.com',
    challenge: 'Integrating AI capabilities into a mobile application while ensuring fast response times and offline functionality.',
    solution: 'Created a hybrid approach with local caching and server-side AI processing, optimized with efficient API calls and smart caching strategies.',
    result: 'Achieved 95% user satisfaction rate, 30% increase in productivity reported by users, featured in App Store & Google Play.',
  },
  {
    id: 3,
    title: 'Real-Time Collaboration Platform',
    category: 'Web Application',
    description: 'A collaborative workspace for teams to work together in real-time with video calls, document editing, and project management.',
    image: '/images/project-3.jpg',
    technologies: ['React', 'WebSocket', 'Redis', 'Socket.io', 'WebRTC'],
    github: 'https://github.com',
    live: 'https://demo.com',
    challenge: 'Building a real-time system that syncs data instantly across hundreds of users without performance degradation.',
    solution: 'Designed a WebSocket-based architecture with Redis for state management, implemented operational transformation for conflict resolution.',
    result: 'Supports 1000+ concurrent users, zero downtime in 18 months, adopted by 50+ enterprise clients.',
  },
  {
    id: 4,
    title: 'DeFi Analytics Dashboard',
    category: 'FinTech',
    description: 'A comprehensive DeFi analytics platform providing real-time insights into decentralized finance protocols.',
    image: '/images/project-4.jpg',
    technologies: ['Next.js', 'GraphQL', 'Web3.js', 'D3.js', 'TypeScript'],
    github: 'https://github.com',
    live: 'https://demo.com',
    challenge: 'Processing and visualizing complex blockchain data in real-time while maintaining accuracy and performance.',
    solution: 'Built a custom data pipeline with The Graph, implemented efficient caching strategies, and created interactive visualizations with D3.js.',
    result: 'Grew to 10,000+ monthly active users, featured in CoinDesk and TechCrunch, recognized as top DeFi analytics tool.',
  },
]

const categories = ['All', 'Full-Stack', 'Mobile App', 'Web Application', 'FinTech']

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface/50 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="section-title">
            Selected <span className="text-secondary">Work</span>
          </h2>
          <p className="section-subtitle">
            A collection of projects that showcase my passion for building exceptional digital experiences.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-sm font-medium rounded-sm transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-white text-black'
                  : 'bg-surfaceLight text-secondary hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Card */}
              <div className="glass rounded-sm overflow-hidden transition-all duration-500 group-hover:transform group-hover:-translate-y-2">
                {/* Image placeholder */}
                <div className="aspect-video bg-surfaceLight relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-surfaceLight to-surface" />
                  
                  {/* Tech stack badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs bg-background/80 backdrop-blur-sm rounded-sm text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      className="flex gap-4"
                    >
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-3 bg-white/10 backdrop-blur-sm rounded-sm text-white hover:bg-white/20 transition-colors"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-3 bg-white/10 backdrop-blur-sm rounded-sm text-white hover:bg-white/20 transition-colors"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-accent-blue uppercase tracking-wider">
                      {project.category}
                    </span>
                    <ArrowUpRight size={16} className="text-secondary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-medium text-white mb-2 group-hover:text-white/80 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-secondary text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface rounded-sm"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-sm text-white hover:bg-black/70 transition-colors"
              >
                <X size={20} />
              </button>

              {/* Header Image */}
              <div className="aspect-video bg-surfaceLight relative">
                <div className="absolute inset-0 bg-gradient-to-br from-surfaceLight to-surface" />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-white/10 rounded-sm text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h2 className="text-3xl font-display font-light text-white mb-4">
                  {selectedProject.title}
                </h2>

                <p className="text-secondary text-lg mb-8">
                  {selectedProject.description}
                </p>

                {/* Links */}
                <div className="flex gap-4 mb-10">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Github size={18} />
                      View Code
                    </a>
                  )}
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center gap-2"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                </div>

                {/* Project Details */}
                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-3">The Challenge</h3>
                    <p className="text-secondary leading-relaxed">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-3">The Solution</h3>
                    <p className="text-secondary leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-3">The Result</h3>
                    <p className="text-secondary leading-relaxed">
                      {selectedProject.result}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

