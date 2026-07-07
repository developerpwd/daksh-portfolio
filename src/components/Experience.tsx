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
