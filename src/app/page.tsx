import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'
import Preloader from '@/components/ui/Preloader'

export const metadata: Metadata = {
  title: 'ArvoDev | Full-Stack Developer',
  description: 'Passionate full-stack developer crafting digital experiences with clean code and creative solutions.',
}

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </>
  )
}

