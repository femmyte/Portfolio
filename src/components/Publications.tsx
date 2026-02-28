"use client";

import { motion } from "framer-motion";
import { scrollReveal, scrollRevealWithDelay } from "@/lib/motion";

const publication = {
  title: "Create Amazon ECS Using Terraform and Fargate",
  summary:
    "In this article, I walk through building a production-ready container infrastructure using Terraform, focusing on automation and reproducibility. Covers ECR, ECS, IAM roles, and full Infrastructure as Code.",
  url: "#",
  platform: "Medium",
};

export default function Publications() {
  return (
    <section
      id="publications"
      className="section-padding px-6 bg-[var(--muted)]/50 dark:bg-[var(--muted)]/30"
      aria-labelledby="publications-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.p
          {...scrollReveal}
          className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-4"
        >
          Writing
        </motion.p>
        <motion.h2
          id="publications-heading"
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.06 }}
          className="text-display font-bold text-[var(--foreground)] mb-12"
        >
          Publications
        </motion.h2>
        <motion.article
          {...scrollRevealWithDelay(0.1)}
          className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 transition-shadow duration-300 hover:shadow-lg"
        >
          <p className="text-caption font-medium text-[var(--muted-foreground)] mb-3">
            {publication.platform}
          </p>
          <h3 className="text-headline font-semibold text-[var(--foreground)] mb-4">
            {publication.title}
          </h3>
          <p className="text-body text-[var(--card-foreground)] mb-6 leading-relaxed">
            {publication.summary}
          </p>
          <a
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center text-body font-medium text-primary-600 dark:text-primary-400"
          >
            Read article
            <svg className="ml-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </motion.article>
      </div>
    </section>
  );
}
