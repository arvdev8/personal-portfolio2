'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Code, Palette, Zap, Layers } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Frontend Development',
    description: 'Building responsive, performant user interfaces with React, Next.js, and modern CSS frameworks.',
  },
  {
    icon: Layers,
    title: 'Backend Development',
    description: 'Creating robust APIs and server-side solutions with Node.js, PostgreSQL, and cloud services.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Designing intuitive user experiences with a focus on accessibility, aesthetics, and usability.',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Optimizing web applications for speed, SEO, and exceptional user experience.',
  },
]

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '99%', label: 'Client Satisfaction' },
]

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0])

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative min-h-screen flex items-center py-20 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Image/Visual */}
          <motion.div
            style={{ y: imageY, opacity: imageOpacity }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              {/* Placeholder for profile image */}
              <div className="absolute inset-0 bg-gradient-to-br from-surfaceLight to-surface" />
              
              {/* Abstract visual representation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 md:w-64 md:h-64 relative">
                  {/* Animated circles */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 border border-white/10 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-4 border border-white/10 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-8 border border-accent-blue/30 rounded-full" style={{ borderStyle: 'dashed' }}
                  />
                  
                  {/* Center content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl md:text-7xl font-display font-light text-white mb-2">
                        AD
                      </div>
                      <div className="text-xs text-secondary uppercase tracking-widest">
                        ArvoDev
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent-blue/10 rounded-full blur-2xl" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent-purple/10 rounded-full blur-2xl" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="glass rounded-sm p-4 text-center"
                >
                  <div className="text-2xl md:text-3xl font-display font-light text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-secondary mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title mb-6">
                About <span className="text-secondary">Me</span>
              </h2>
              
              <div className="space-y-6 text-secondary text-lg leading-relaxed">
                <p>
                  Hello! I&apos;m <strong className="text-white">ArvoDev</strong>, a passionate full-stack 
                  developer with a love for creating elegant solutions to complex problems. My journey 
                  in web development started with curiosity about how things work on the internet, 
                  and it has evolved into a career dedicated to crafting exceptional digital experiences.
                </p>
                <p>
                  I believe in the power of <span className="text-accent-blue">clean code</span>, 
                  <span className="text-accent-purple"> thoughtful design</span>, and 
                  <span className="text-accent-teal"> user-centric development</span>. Every project 
                  I work on is an opportunity to push boundaries and create something meaningful.
                </p>
                <p>
                  When I&apos;m not coding, you can find me exploring new technologies, 
                  contributing to open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>

              {/* Services */}
              <div className="mt-10 grid sm:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="card group cursor-pointer"
                  >
                    <service.icon 
                      size={28} 
                      className="mb-3 text-secondary group-hover:text-white transition-colors" 
                    />
                    <h3 className="text-lg font-medium text-white mb-1">{service.title}</h3>
                    <p className="text-sm text-secondary group-hover:text-secondary/80 transition-colors">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

