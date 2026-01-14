'use client'

import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import gsap from 'gsap'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    if (isInView && textRef.current) {
      // GSAP animation for the text reveal
      const ctx = gsap.context(() => {
        gsap.from('.hero-text-line', {
          y: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power4.out',
          delay: 0.5,
        })
        
        gsap.from('.hero-btn', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 1.2,
        })
        
        gsap.from('.hero-social', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 1.5,
        })
      }, textRef.current)
      
      return () => ctx.revert()
    }
  }, [isInView])

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient orbs */}
        <motion.div
          style={{ y, opacity }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[120px]"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '-30%']), opacity }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-purple/10 rounded-full blur-[120px]"
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_70%,transparent_100%)]" />
      </div>

      {/* Content */}
      <div ref={textRef} className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left side - Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Intro text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hero-text-line text-secondary text-sm md:text-base uppercase tracking-[0.2em] mb-6"
            >
              Full-Stack Developer
            </motion.p>

            {/* Main heading */}
            <h1 className="hero-text-line text-5xl md:text-7xl lg:text-8xl font-display font-light leading-[0.9] tracking-tight mb-6">
              <span className="block text-white">Crafting</span>
              <span className="block text-gradient">Digital</span>
              <span className="block text-white">Experiences</span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="hero-text-line text-secondary text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
            >
              I&apos;m ArvoDev, a passionate developer who transforms complex problems into 
              elegant, performant, and user-centric digital solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="hero-btn flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="#projects" className="btn-primary flex items-center justify-center gap-2">
                View Projects
                <ArrowRight size={18} />
              </Link>
              <Link href="#contact" className="btn-secondary flex items-center justify-center gap-2">
                Get In Touch
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="hero-social flex gap-4 justify-center lg:justify-start mt-10"
            >
              {[
                { href: 'https://github.com', icon: Github, label: 'GitHub' },
                { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
                { href: 'mailto:hello@arvodev.com', icon: Mail, label: 'Email' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-3 bg-surfaceLight border border-white/5 rounded-sm 
                           text-secondary hover:text-white hover:border-white/20 
                           transition-all duration-300 hover:scale-110"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right side - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="hidden lg:block flex-1 max-w-lg"
          >
            {/* Code-like visual element */}
            <div className="glass rounded-sm p-8 font-mono text-sm leading-relaxed">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-accent-blue">const</div>{' '}
              <span className="text-accent-purple">developer</span>{' '}
              <span className="text-secondary">=</span>{' '}
              <span className="text-yellow-400">{'{'}</span>
              <div className="pl-4 mt-2">
                <span className="text-accent-blue">name:</span>{' '}
                <span className="text-green-400">&apos;ArvoDev&apos;</span>,
              </div>
              <div className="pl-4">
                <span className="text-accent-blue">skills:</span>{' '}
                <span className="text-yellow-400">[</span>
                <span className="text-green-400">&apos;React&apos;</span>,
                <span className="text-green-400 ml-1">&apos;Next.js&apos;</span>,
                <span className="text-green-400 ml-1">&apos;TypeScript&apos;</span>
                <span className="text-yellow-400">]</span>,
              </div>
              <div className="pl-4">
                <span className="text-accent-blue">passion:</span>{' '}
                <span className="text-green-400">&apos;Creating impact&apos;</span>
              </div>
              <span className="text-yellow-400">{'}'}</span>;
              <div className="mt-4 text-secondary">
                <span className="text-accent-blue">await</span>{' '}
                <span className="text-yellow-400">build</span>
                <span className="text-yellow-400">()</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-secondary uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-12 bg-gradient-to-b from-secondary to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}

