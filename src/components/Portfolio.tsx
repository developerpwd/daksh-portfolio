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
