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
