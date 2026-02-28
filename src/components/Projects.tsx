"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { projects, type Project, type ProjectCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { scrollReveal, staggerContainer, staggerItem } from "@/lib/motion";

const filters: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "cloud", label: "Cloud" },
  { value: "data", label: "Data" },
  { value: "devops", label: "DevOps" },
];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="section-padding px-6" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-6xl">
        <motion.div
          {...scrollReveal}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-16"
        >
          <div>
            <p className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-3">
              Featured work
            </p>
            <h2 id="projects-heading" className="text-display font-bold text-[var(--foreground)]">
              Architecture & projects
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2.5 rounded-lg text-caption font-medium transition-all duration-300 ${
                  filter === f.value
                    ? "bg-[var(--foreground)] text-[var(--background)] shadow-md"
                    : "bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]/80"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project, i) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ProjectCard project={project} onClick={() => setSelected(project)} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
