# Daksh Verma Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a graphic designer portfolio for Daksh Verma with a creative dark theme, masonry portfolio grid powered by Supabase, and an admin upload page.

**Architecture:** Next.js 16 SPA with client-side components. Supabase provides persistent storage (Postgres table for metadata, Storage bucket for images). Admin page uses simple password gate via environment variable. Portfolio section fetches from Supabase on mount. Deploy via GitHub → Vercel.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion 12, Supabase JS, Lucide React

---

## File Structure

```
E:/Projects/Daksh Portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx              (MODIFY — metadata for Daksh)
│   │   ├── page.tsx                (MODIFY — import new components)
│   │   ├── globals.css             (MODIFY — new accent colors)
│   │   └── admin/
│   │       └── page.tsx            (CREATE — admin upload page)
│   ├── components/
│   │   ├── Navbar.tsx              (REWRITE)
│   │   ├── Hero.tsx                (REWRITE)
│   │   ├── About.tsx               (REWRITE)
│   │   ├── Portfolio.tsx           (CREATE — replaces Projects.tsx)
│   │   ├── Experience.tsx          (CREATE)
│   │   ├── Skills.tsx              (REWRITE)
│   │   ├── Contact.tsx             (REWRITE)
│   │   ├── Footer.tsx              (REWRITE)
│   │   └── BlurText.tsx            (KEEP — no changes)
│   └── lib/
│       └── supabase.ts             (CREATE)
├── package.json                    (MODIFY — rename, add supabase)
├── next.config.ts                  (MODIFY — add image domains)
└── .env.local                      (CREATE — env vars, gitignored)
```

**DELETE:** `src/components/Projects.tsx` (replaced by Portfolio.tsx)

---

### Task 1: Project Setup — package.json, dependencies, env, git init

**Files:**
- Modify: `package.json`
- Modify: `.gitignore`
- Create: `.env.local`
- Delete: `src/components/Projects.tsx`

- [ ] **Step 1: Update package.json**

```json
{
  "name": "daksh-portfolio",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2",
    "framer-motion": "^12.38.0",
    "lucide-react": "^1.7.0",
    "next": "16.2.1",
    "react": "19.2.4",
    "react-dom": "19.2.4"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.1",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

- [ ] **Step 2: Create .env.local**

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ADMIN_PASSWORD=daksh2026
```

(Supabase values filled in after Task 10)

- [ ] **Step 3: Delete old Projects.tsx**

```bash
rm "E:/Projects/Daksh Portfolio/src/components/Projects.tsx"
```

- [ ] **Step 4: Install dependencies**

```bash
cd "E:/Projects/Daksh Portfolio" && npm install
```

Expected: `added N packages` including `@supabase/supabase-js`

- [ ] **Step 5: Init git repo and commit**

```bash
cd "E:/Projects/Daksh Portfolio" && git init && git add -A && git commit -m "chore: init daksh portfolio from template"
```

---

### Task 2: Theme — globals.css

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Rewrite globals.css with gradient accent theme**

```css
@import "tailwindcss";

:root {
  --background: #0a0a0a;
  --foreground: #ededed;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
  --color-accent: #FF6B6B;
  --color-accent-end: #FF8E53;
  --color-accent-dim: #e55a5a;
  --color-card: #111111;
  --color-card-hover: #1a1a1a;
  --color-border: #222222;
  --color-muted: #888888;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), Arial, Helvetica, sans-serif;
}

html {
  scroll-behavior: smooth;
}

/* Gradient text utility */
.gradient-text {
  background: linear-gradient(135deg, #FF6B6B, #FF8E53);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #0a0a0a;
}

::-webkit-scrollbar-thumb {
  background: #333;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Selection color */
::selection {
  background: #FF6B6B;
  color: #000;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/globals.css && git commit -m "style: add gradient accent theme for graphic designer"
```

---

### Task 3: Layout & Page — metadata and component imports

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Rewrite layout.tsx**

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daksh Verma | Graphic & UI/UX Designer",
  description:
    "Portfolio of Daksh Verma — Graphic Designer & UI/UX Designer with 4+ years of experience in creative design, social media management, and Meta Ads campaigns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Rewrite page.tsx**

```tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx src/app/page.tsx && git commit -m "feat: update layout metadata and page imports for Daksh"
```

---

### Task 4: Navbar

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: Rewrite Navbar.tsx**

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="text-2xl font-bold tracking-tighter">
          <span className="gradient-text">DV</span>
          <span className="text-foreground">.</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-sm text-muted hover:text-accent transition-colors duration-300 tracking-wide uppercase"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://www.behance.net/dakshverma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 bg-gradient-to-r from-accent to-accent-end text-white rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Behance
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-border"
          >
            <ul className="flex flex-col items-center gap-6 py-8">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg text-muted hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://www.behance.net/dakshverma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 bg-gradient-to-r from-accent to-accent-end text-white rounded-full font-medium"
                >
                  Behance
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Navbar.tsx && git commit -m "feat: rewrite Navbar with DV logo and Behance CTA"
```

---

### Task 5: Hero

**Files:**
- Modify: `src/components/Hero.tsx`

- [ ] **Step 1: Rewrite Hero.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import BlurText from "./BlurText";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)",
          backgroundSize: "4rem 4rem",
          maskImage:
            "radial-gradient(ellipse 80% 50% at 50% 50%, #000 70%, transparent 110%)",
        }}
      />

      {/* Gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] -z-10 bg-gradient-to-br from-accent/10 to-accent-end/10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm uppercase tracking-[0.3em] text-accent mb-6 font-mono"
        >
          Graphic & UI/UX Designer
        </motion.p>

        <BlurText
          text="DAKSH"
          delay={80}
          animateBy="letters"
          direction="top"
          className="font-bold text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-tighter justify-center"
        />
        <BlurText
          text="VERMA"
          delay={80}
          animateBy="letters"
          direction="top"
          className="font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[8rem] leading-[0.85] tracking-tighter justify-center mt-2 gradient-text"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-lg md:text-xl text-muted max-w-xl mx-auto"
        >
          Crafting stunning visuals, UI/UX designs & social media creatives.
          <br />
          <span className="gradient-text font-semibold">4+ years of creative experience.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#portfolio"
            className="px-8 py-3 bg-gradient-to-r from-accent to-accent-end text-white rounded-full font-semibold hover:opacity-90 transition-opacity text-center"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-border text-foreground rounded-full font-semibold hover:border-accent hover:text-accent transition-colors text-center"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6 text-muted" />
        </motion.div>
      </motion.a>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Hero.tsx && git commit -m "feat: rewrite Hero with Daksh content and gradient theme"
```

---

### Task 6: About

**Files:**
- Modify: `src/components/About.tsx`

- [ ] **Step 1: Rewrite About.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { Palette, Layout, Share2, Megaphone } from "lucide-react";

const highlights = [
  {
    icon: Palette,
    title: "Graphic Design",
    desc: "Meta Ads creatives, social media posts, website banners & AI-powered graphics",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    desc: "Website interfaces and user experiences designed in Figma with attention to detail",
  },
  {
    icon: Share2,
    title: "Social Media",
    desc: "End-to-end social media account management, content creation & scheduling",
  },
  {
    icon: Megaphone,
    title: "Meta Ads",
    desc: "Campaign setup, creative design & optimization for reach and engagement",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm uppercase tracking-[0.3em] font-mono mb-4">
            About Me
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
            Designer who creates visuals
            <br />
            <span className="text-muted">that captivate & convert.</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mb-16 leading-relaxed">
            I have 4+ years of experience in the creative and web industry, with
            expertise in Graphic Design. I also have experience in UI/UX design
            for web, along with social media management, including the setup and
            execution of Meta Ads campaigns aimed at optimizing reach and
            engagement across platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300"
            >
              <item.icon className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/About.tsx && git commit -m "feat: rewrite About with Daksh's design expertise"
```

---

### Task 7: Experience (new component)

**Files:**
- Create: `src/components/Experience.tsx`

- [ ] **Step 1: Create Experience.tsx**

```tsx
"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Fx Retina",
    role: "Graphic Designer",
    period: "Nov 2025 — Present",
    location: "Lucknow",
    tasks: [
      "Designing Meta ADs creative & AI Graphics",
      "Create AI UGC Videos for Meta Ads Campaigns",
      "Designing social media posts & Website banners",
      "Handling Client Meeting and Client Coordination",
    ],
  },
  {
    company: "Wire Wings IT Solutions",
    role: "Graphic Designer & UI/UX",
    period: "Jan 2024 — Nov 2025",
    location: "Lucknow",
    tasks: [
      "Designing Meta ADs creative and Setup ADs & run campaigns",
      "Handling the Social Media Accounts",
      "Designing social media posts & Website banners",
      "Designing UI/UX for websites",
    ],
  },
  {
    company: "Kikai Technologies Pvt. Ltd.",
    role: "Graphic Designer & Social Media Executive",
    period: "Sep 2022 — Nov 2023",
    location: "Gurgaon",
    tasks: [
      "Design social media posts, Website banners",
      "Design the Blog Images part of the projects",
      "Handling the Social Media Accounts",
    ],
  },
  {
    company: "Arun Soil Lab Pvt. Ltd.",
    role: "Graphic Designer",
    period: "Dec 2020 — Aug 2022",
    location: "Lucknow",
    tasks: [],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm uppercase tracking-[0.3em] font-mono mb-4">
            Experience
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16">
            Where I&apos;ve worked<span className="gradient-text">.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative pl-8 md:pl-0 mb-12 last:mb-0 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-2 w-3 h-3 rounded-full bg-gradient-to-r from-accent to-accent-end left-0 md:left-auto ${
                  i % 2 === 0
                    ? "md:right-0 md:translate-x-[calc(50%+0.5px)]"
                    : "md:left-0 md:-translate-x-[calc(50%+0.5px)]"
                }`}
              />

              <div className="p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-colors">
                <p className="text-accent text-sm font-mono mb-1">{exp.period}</p>
                <h3 className="text-xl font-semibold mb-1">{exp.company}</h3>
                <p className="text-muted text-sm mb-1">{exp.role}</p>
                <p className="text-muted/60 text-xs mb-3">{exp.location}</p>
                {exp.tasks.length > 0 && (
                  <ul className={`space-y-1 ${i % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.tasks.map((task, ti) => (
                      <li key={ti} className="text-sm text-muted">
                        {task}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Experience.tsx && git commit -m "feat: add Experience timeline component"
```

---

### Task 8: Skills

**Files:**
- Modify: `src/components/Skills.tsx`

- [ ] **Step 1: Rewrite Skills.tsx**

```tsx
"use client";

import { motion } from "framer-motion";

const tools = [
  { name: "Adobe Photoshop", years: 5 },
  { name: "Adobe Illustrator", years: 5 },
  { name: "Canva", years: 4 },
  { name: "Figma", years: 2 },
  { name: "Meta Ads", years: 2 },
];

const stats = [
  { number: "4+", label: "Years Experience" },
  { number: "4", label: "Companies Worked" },
  { number: "5", label: "Tools Mastered" },
  { number: "100+", label: "Designs Created" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm uppercase tracking-[0.3em] font-mono mb-4">
            Tools & Skills
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16">
            My creative toolkit<span className="gradient-text">.</span>
          </h2>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card border border-border"
            >
              <p className="text-4xl md:text-5xl font-bold gradient-text mb-2 font-mono">
                {stat.number}
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tools with progress */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{tool.name}</h3>
                <span className="text-accent font-mono text-sm">{tool.years} yrs</span>
              </div>
              <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(tool.years / 5) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent-end"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Skills.tsx && git commit -m "feat: rewrite Skills with Daksh's tools and progress bars"
```

---

### Task 9: Contact & Footer

**Files:**
- Modify: `src/components/Contact.tsx`
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Rewrite Contact.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

function BehanceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const contactLinks = [
  {
    icon: BehanceIcon,
    label: "Behance",
    href: "https://www.behance.net/dakshverma",
    primary: true,
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daksh-verma",
    primary: false,
  },
  {
    icon: Mail,
    label: "harshvrite@gmail.com",
    href: "mailto:harshvrite@gmail.com",
    primary: false,
  },
  {
    icon: Phone,
    label: "+91 8574399040",
    href: "tel:+918574399040",
    primary: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-accent text-sm uppercase tracking-[0.3em] font-mono mb-4">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Let&apos;s create something
            <span className="gradient-text"> amazing.</span>
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto mb-12">
            Looking for a graphic designer or need stunning ad creatives?
            Let&apos;s connect.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  link.primary
                    ? "bg-gradient-to-r from-accent to-accent-end text-white hover:opacity-90 text-lg px-8 py-4"
                    : "border border-border text-foreground hover:border-accent hover:text-accent"
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
                {link.href.startsWith("http") && (
                  <ArrowUpRight className="w-4 h-4" />
                )}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Rewrite Footer.tsx**

```tsx
"use client";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Daksh Verma. All rights reserved.
        </p>
        <a
          href="#hero"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Contact.tsx src/components/Footer.tsx && git commit -m "feat: rewrite Contact with Behance/LinkedIn/Email/Phone and Footer"
```

---

### Task 10: Supabase Client & Setup

**Files:**
- Create: `src/lib/supabase.ts`
- Modify: `next.config.ts`

- [ ] **Step 1: Create src/lib/supabase.ts**

```bash
mkdir -p "E:/Projects/Daksh Portfolio/src/lib"
```

```tsx
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string | null;
  image_url: string;
  featured: boolean;
  created_at: string;
}
```

- [ ] **Step 2: Update next.config.ts for Supabase image domains**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 3: Commit**

```bash
git add src/lib/supabase.ts next.config.ts && git commit -m "feat: add Supabase client and config"
```

---

### Task 11: Portfolio Component (Supabase-powered)

**Files:**
- Create: `src/components/Portfolio.tsx`

- [ ] **Step 1: Create Portfolio.tsx**

```tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { X, Expand } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Project } from "@/lib/supabase";

const categories = ["All", "Ads Creative", "Social Media", "UI/UX", "Branding", "Other"];

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setProjects(data);
      }
      setLoading(false);
    }
    fetchProjects();
  }, []);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [closeLightbox]);

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm uppercase tracking-[0.3em] font-mono mb-4">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Creative work that
            <span className="gradient-text"> stands out</span>
          </h2>
          <p className="text-muted text-lg mb-10">
            A collection of my best designs, ad creatives & UI/UX projects.
          </p>
        </motion.div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? "bg-gradient-to-r from-accent to-accent-end text-white"
                  : "bg-card border border-border text-muted hover:border-accent/50 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted">Loading projects...</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted text-lg">No projects yet in this category.</p>
          </div>
        )}

        {/* Masonry grid */}
        <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative break-inside-avoid rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 overflow-hidden cursor-pointer"
              onClick={() => setLightbox(project)}
            >
              {project.featured && (
                <div className="absolute top-4 right-4 z-10 px-2 py-1 bg-accent/20 text-accent text-xs rounded-full font-mono backdrop-blur-sm">
                  Featured
                </div>
              )}

              <div className="relative overflow-hidden">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <Expand className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                {project.description && (
                  <p className="text-sm text-muted mt-1">{project.description}</p>
                )}
                <span className="inline-block mt-2 px-2 py-1 text-xs bg-background rounded-md border border-border text-muted font-mono">
                  {project.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/80 hover:text-white z-50"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.image_url}
                alt={lightbox.title}
                className="w-full max-h-[75vh] object-contain rounded-lg"
              />
              <div className="mt-4 text-center">
                <h3 className="text-xl font-semibold text-white">{lightbox.title}</h3>
                {lightbox.description && (
                  <p className="text-white/60 mt-1">{lightbox.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Portfolio.tsx && git commit -m "feat: add Portfolio component with Supabase fetch, masonry grid, and lightbox"
```

---

### Task 12: Admin Upload Page

**Files:**
- Create: `src/app/admin/page.tsx`

- [ ] **Step 1: Create admin directory and page**

```bash
mkdir -p "E:/Projects/Daksh Portfolio/src/app/admin"
```

```tsx
"use client";

import { useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { Project } from "@/lib/supabase";
import { Upload, Trash2, LogIn, LogOut, Plus } from "lucide-react";

const CATEGORIES = ["Ads Creative", "Social Media", "UI/UX", "Branding", "Other"];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setAuthError("");
      fetchProjects();
    } else {
      setAuthError("Incorrect password");
    }
  }

  async function fetchProjects() {
    setLoadingProjects(true);
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setProjects(data);
    setLoadingProjects(false);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !title.trim()) {
      setMessage("Title and image are required");
      return;
    }

    setUploading(true);
    setMessage("");

    const ext = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload(fileName, file, { contentType: file.type });

    if (uploadError) {
      setMessage(`Upload failed: ${uploadError.message}`);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("portfolio")
      .getPublicUrl(fileName);

    const { error: insertError } = await supabase.from("projects").insert({
      title: title.trim(),
      category,
      description: description.trim() || null,
      image_url: urlData.publicUrl,
      featured,
    });

    if (insertError) {
      setMessage(`Save failed: ${insertError.message}`);
    } else {
      setMessage("Project uploaded successfully!");
      setTitle("");
      setDescription("");
      setFeatured(false);
      setFile(null);
      setPreview(null);
      if (fileRef.current) fileRef.current.value = "";
      fetchProjects();
    }
    setUploading(false);
  }

  async function handleDelete(project: Project) {
    if (!confirm(`Delete "${project.title}"?`)) return;

    const fileName = project.image_url.split("/").pop();
    if (fileName) {
      await supabase.storage.from("portfolio").remove([fileName]);
    }
    await supabase.from("projects").delete().eq("id", project.id);
    fetchProjects();
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm p-8 rounded-2xl bg-[#111] border border-[#222]"
        >
          <h1 className="text-2xl font-bold text-white mb-6 text-center">
            Admin Login
          </h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] border border-[#333] text-white placeholder-[#666] mb-4 focus:outline-none focus:border-[#FF6B6B]"
          />
          {authError && (
            <p className="text-red-400 text-sm mb-4">{authError}</p>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <LogIn className="w-4 h-4" /> Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">
            <span className="bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] bg-clip-text text-transparent">
              Portfolio
            </span>{" "}
            Admin
          </h1>
          <button
            onClick={() => setAuthenticated(false)}
            className="flex items-center gap-2 text-sm text-[#888] hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Upload form */}
        <form
          onSubmit={handleUpload}
          className="p-6 rounded-2xl bg-[#111] border border-[#222] mb-8"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#FF6B6B]" /> Add Project
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-[#888] mb-1">Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-[#0a0a0a] border border-[#333] text-white focus:outline-none focus:border-[#FF6B6B]"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-[#888] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-[#0a0a0a] border border-[#333] text-white focus:outline-none focus:border-[#FF6B6B]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm text-[#888] mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full px-4 py-2 rounded-lg bg-[#0a0a0a] border border-[#333] text-white focus:outline-none focus:border-[#FF6B6B] resize-none"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-[#888] mb-1">Image *</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm text-[#888] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#222] file:text-white file:cursor-pointer hover:file:bg-[#333]"
              required
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-3 max-h-48 rounded-lg border border-[#333]"
              />
            )}
          </div>

          <div className="flex items-center gap-4 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#FF6B6B]"
              />
              <span className="text-sm">Featured project</span>
            </label>
          </div>

          {message && (
            <p
              className={`text-sm mb-4 ${
                message.includes("success") ? "text-green-400" : "text-red-400"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={uploading}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            {uploading ? "Uploading..." : "Upload Project"}
          </button>
        </form>

        {/* Existing projects */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Existing Projects ({projects.length})
          </h2>

          {loadingProjects && <p className="text-[#888]">Loading...</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className="rounded-xl bg-[#111] border border-[#222] overflow-hidden"
              >
                <img
                  src={p.image_url}
                  alt={p.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{p.title}</h3>
                      <p className="text-xs text-[#888]">{p.category}</p>
                    </div>
                    <button
                      onClick={() => handleDelete(p)}
                      className="text-red-400 hover:text-red-300 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/admin/page.tsx && git commit -m "feat: add admin upload page with Supabase storage"
```

---

### Task 13: Admin Auth API Route

**Files:**
- Create: `src/app/api/admin/auth/route.ts`

- [ ] **Step 1: Create API route**

```bash
mkdir -p "E:/Projects/Daksh Portfolio/src/app/api/admin/auth"
```

```ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { password } = await request.json();

  if (password === process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid password" }, { status: 401 });
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/api/admin/auth/route.ts && git commit -m "feat: add admin auth API route"
```

---

### Task 14: Supabase Project Setup

This task creates the actual Supabase project, table, and storage bucket using the Supabase MCP tools.

- [ ] **Step 1: Create Supabase project** (or use existing one)

Use `list_projects` to check existing projects. If none suitable, create one with `create_project` named "daksh-portfolio".

- [ ] **Step 2: Create the projects table**

Run migration with SQL:

```sql
CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  description text,
  image_url text NOT NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access" ON projects
  FOR SELECT USING (true);

CREATE POLICY "Public insert access" ON projects
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Public delete access" ON projects
  FOR DELETE USING (true);
```

- [ ] **Step 3: Create storage bucket**

Use `execute_sql`:

```sql
INSERT INTO storage.buckets (id, name, public) VALUES ('portfolio', 'portfolio', true);

CREATE POLICY "Public read portfolio" ON storage.objects
  FOR SELECT USING (bucket_id = 'portfolio');

CREATE POLICY "Public upload portfolio" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'portfolio');

CREATE POLICY "Public delete portfolio" ON storage.objects
  FOR DELETE USING (bucket_id = 'portfolio');
```

- [ ] **Step 4: Get project URL and anon key**

Use `get_project_url` and `get_publishable_keys` to get the values. Update `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=<actual URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<actual key>
ADMIN_PASSWORD=daksh2026
```

---

### Task 15: Build, Test & Deploy

- [ ] **Step 1: Verify build**

```bash
cd "E:/Projects/Daksh Portfolio" && npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 2: Test locally**

```bash
cd "E:/Projects/Daksh Portfolio" && npm run dev
```

Visit `http://localhost:3000` — verify all sections render.
Visit `http://localhost:3000/admin` — verify login and upload flow.

- [ ] **Step 3: Create GitHub repo and push**

```bash
cd "E:/Projects/Daksh Portfolio"
gh repo create daksh-portfolio --public --source=. --remote=origin --push
```

- [ ] **Step 4: Deploy to Vercel**

```bash
cd "E:/Projects/Daksh Portfolio" && npx vercel --yes
```

Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `ADMIN_PASSWORD`

Then deploy to production:

```bash
npx vercel --prod
```

- [ ] **Step 5: Final commit**

```bash
git add -A && git commit -m "chore: finalize portfolio for deployment"
git push
```
