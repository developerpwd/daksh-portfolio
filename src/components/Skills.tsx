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
