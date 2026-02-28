"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { productionProjects } from "@/data/productionProjects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { scrollReveal, staggerContainer, staggerItem } from "@/lib/motion";
import type { Project } from "@/data/projects";

export default function MoreProductionWork() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section
      id="production"
      className="section-padding px-6 bg-[var(--muted)]/50 dark:bg-[var(--muted)]/30"
      aria-labelledby="production-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollReveal} className="mb-16">
          <p className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-3">
            Real-world systems
          </p>
          <h2 id="production-heading" className="text-display font-bold text-[var(--foreground)]">
            More production work
          </h2>
          <p className="mt-4 text-body-lg text-[var(--muted-foreground)] max-w-2xl">
            Systems built for organizations: security training, learning platforms, and enterprise SaaS. Fullstack, cloud, and platform engineering in production.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {productionProjects.map((project) => (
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
