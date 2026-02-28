"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/data/projects";

type Props = { project: Project | null; onClose: () => void };

const modalTransition = { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] };

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const handleEscape = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <React.Fragment key={project.id}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={modalTransition}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={modalTransition}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={modalTransition}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl p-8 sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex justify-between items-start gap-6 mb-8">
              <div>
                <span className="inline-block px-3 py-1 rounded-lg bg-[var(--muted)] text-label font-medium text-[var(--muted-foreground)] uppercase tracking-wider mb-3">
                  {project.category}
                </span>
                <h2 id="modal-title" className="text-headline font-bold text-[var(--foreground)]">
                  {project.title}
                </h2>
                <p className="text-body text-[var(--muted-foreground)] mt-2">
                  {project.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2.5 rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-8 text-[var(--foreground)]">
              <div>
                <h3 className="text-label font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">
                  Problem
                </h3>
                <p className="text-body text-[var(--card-foreground)] leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h3 className="text-label font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">
                  Solution
                </h3>
                <p className="text-body text-[var(--card-foreground)] leading-relaxed">
                  {project.solution}
                </p>
              </div>
              <div>
                <h3 className="text-label font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">
                  Architecture
                </h3>
                <p className="text-body text-[var(--card-foreground)] leading-relaxed">
                  {project.architecture}
                </p>
              </div>
              <div>
                <h3 className="text-label font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-3">
                  Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-[var(--muted)] text-caption text-[var(--card-foreground)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {project.features && project.features.length > 0 && (
                <div>
                  <h3 className="text-label font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-3">
                    Key features
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-body text-[var(--card-foreground)]">
                    {project.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h3 className="text-label font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">
                  Business impact
                </h3>
                <p className="text-body text-[var(--card-foreground)] leading-relaxed">
                  {project.impact}
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-body font-medium text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    View on GitHub
                    <svg className="ml-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
                {project.link && project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-body font-medium text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    View project
                    <svg className="ml-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
            </motion.div>
          </motion.div>
        </React.Fragment>
      ) : null}
    </AnimatePresence>
  );
}
