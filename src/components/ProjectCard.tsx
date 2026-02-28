"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { MOTION } from "@/lib/motion";

type Props = { project: Project; onClick: () => void };

export default function ProjectCard({ project, onClick }: Props) {
  return (
    <motion.article
      className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer text-left h-full flex flex-col"
      whileHover={{
        scale: 1.02,
        transition: { duration: MOTION.duration.fast, ease: MOTION.ease },
      }}
      transition={{ duration: MOTION.duration.fast, ease: MOTION.ease }}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title}`}
    >
      <span className="inline-block px-3 py-1 rounded-lg bg-[var(--muted)] text-label font-medium text-[var(--muted-foreground)] uppercase tracking-wider mb-5 w-fit">
        {project.category}
      </span>
      <h3 className="text-title font-semibold text-[var(--foreground)] mb-2">
        {project.title}
      </h3>
      <p className="text-caption text-[var(--muted-foreground)] leading-relaxed flex-1">
        {project.tagline}
      </p>
      <p className="mt-6 text-caption font-medium text-primary-600 dark:text-primary-400">
        View details →
      </p>
    </motion.article>
  );
}
