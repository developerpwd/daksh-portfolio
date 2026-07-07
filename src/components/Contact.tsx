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
