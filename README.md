# ArvoDev Portfolio

A modern, minimalist personal portfolio website inspired by rickwaalders.com. Built with Next.js 14, Tailwind CSS, Framer Motion, and GSAP for smooth animations.

![Portfolio Preview](./preview.png)

## ✨ Features

- **Modern Dark Mode Design** - Cinematic, premium aesthetic with smooth color transitions
- **Smooth Scrolling** - Powered by Lenis for buttery smooth scroll experiences
- **Advanced Animations** - Framer Motion + GSAP for scroll-based and micro-interactions
- **Responsive Design** - Fully optimized for all screen sizes
- **SEO Ready** - Built with Next.js App Router and proper metadata
- **Form Validation** - React Hook Form + Zod for robust form handling
- **Email Integration** - Ready for EmailJS or Resend integration
- **TypeScript** - Full type safety throughout the codebase

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/arvodev/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your credentials:
   ```env
   # EmailJS Configuration (for contact form)
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   
   # Optional: Analytics
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
arvodev-portfolio/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts      # Contact form API endpoint
│   │   ├── globals.css           # Global styles & Tailwind
│   │   ├── layout.tsx            # Root layout with providers
│   │   └── page.tsx              # Main page composition
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx        # Site footer
│   │   │   └── Navbar.tsx        # Auto-hide blur navbar
│   │   ├── sections/
│   │   │   ├── About.tsx         # About section
│   │   │   ├── Contact.tsx       # Contact form section
│   │   │   ├── Experience.tsx    # Timeline section
│   │   │   ├── Hero.tsx          # Hero section
│   │   │   ├── Projects.tsx      # Projects grid/modal
│   │   │   └── Skills.tsx        # Skills & expertise
│   │   └── ui/
│   │       ├── Preloader.tsx     # Loading animation
│   │       └── SmoothScroll.tsx  # Lenis wrapper
│   └── lib/
│       └── utils.ts              # Utility functions
├── public/
│   ├── images/                   # Project images
│   └── resume.pdf                # Resume file
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🎨 Customization

### Colors & Theme

Modify `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  background: '#0a0a0a',
  surface: '#121212',
  primary: '#ffffff',
  secondary: '#888888',
  accent: {
    blue: '#3b82f6',
    purple: '#8b5cf6',
    // ...
  }
}
```

### Typography

The project uses Inter for body text and Space Grotesk for headings. Update in `src/app/layout.tsx`:

```typescript
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'], 
  variable: '--font-space-grotesk' 
})
```

### Projects Data

Edit `src/components/sections/Projects.tsx` to update your projects:

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project',
    category: 'Web App',
    // ...
  },
  // Add more projects
]
```

### Experience Timeline

Update `src/components/sections/Experience.tsx` with your work history.

## 📧 Contact Form Setup

### Option 1: EmailJS (Recommended for static sites)

1. Create account at [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Add credentials to `.env.local`

### Option 2: Resend (For production)

```bash
npm install resend
```

Update `src/app/api/contact/route.ts`:

```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  const { name, email, subject, message } = await request.json()
  
  await resend.emails.send({
    from: 'Portfolio <onboarding@resend.dev>',
    to: 'hello@arvodev.com',
    subject: `Portfolio: ${subject}`,
    html: `<p>From: ${name} (${email})</p><p>${message}</p>`
  })
  
  return NextResponse.json({ message: 'Sent!' })
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion + GSAP
- **Smooth Scroll**: Lenis
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Deployment**: Vercel
- **Language**: TypeScript

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact

- **Email**: hello@arvodev.com
- **GitHub**: [@arvodev](https://github.com/arvodev)
- **LinkedIn**: [arvodev](https://linkedin.com/in/arvodev)

---

Built with ❤️ by ArvoDev

