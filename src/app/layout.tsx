import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/ui/SmoothScroll'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ArvoDev | Full-Stack Developer',
  description: 'Passionate full-stack developer crafting digital experiences with clean code and creative solutions.',
  keywords: ['full-stack developer', 'web developer', 'react', 'nextjs', 'typescript', 'portfolio'],
  authors: [{ name: 'ArvoDev' }],
  openGraph: {
    title: 'ArvoDev | Full-Stack Developer',
    description: 'Passionate full-stack developer crafting digital experiences with clean code and creative solutions.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ArvoDev | Full-Stack Developer',
    description: 'Passionate full-stack developer crafting digital experiences with clean code and creative solutions.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-background text-primary selection:bg-white/20`}>
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}

