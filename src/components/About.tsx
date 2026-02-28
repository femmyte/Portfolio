"use client";

import { motion } from "framer-motion";
import { scrollReveal } from "@/lib/motion";

export default function About() {
  return (
    <section
      id="about"
      className="section-padding px-6 bg-[var(--muted)]/50 dark:bg-[var(--muted)]/30"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.p
          {...scrollReveal}
          className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-4"
        >
          About
        </motion.p>
        <motion.h2
          id="about-heading"
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.06 }}
          className="text-display font-bold text-[var(--foreground)] mb-12"
        >
          Systems over code.
        </motion.h2>
        <motion.div
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.1 }}
          className="space-y-8 text-body-lg text-[var(--card-foreground)] leading-relaxed"
        >
          <p>
            Most engineers focus on writing code. I focus on <strong className="font-semibold text-[var(--foreground)]">designing systems</strong> — systems that move data reliably, scale under pressure, and deliver business decisions in real time.
          </p>
          <p>
            I work as a <strong className="font-semibold text-[var(--foreground)]">cloud engineer</strong>, <strong className="font-semibold text-[var(--foreground)]">fullstack developer</strong>, <strong className="font-semibold text-[var(--foreground)]">SaaS system builder</strong>, and <strong className="font-semibold text-[var(--foreground)]">data & infrastructure engineer</strong>. My journey wasn&apos;t accidental — I became obsessed with how infrastructure and product decisions affect cost, scalability, and business growth. That pushed me deep into Infrastructure as Code (Terraform), data pipelines (Airflow + S3 + Redshift), containerization (Docker, ECR, ECS), CI/CD, fullstack (Next.js, React), and AWS serverless and managed services (Lambda, API Gateway, DynamoDB, and more). I build real-world systems used by organizations.
          </p>
          <p>
            Beyond technology, I believe access changes lives. That belief led me to co-build <strong className="font-semibold text-[var(--foreground)]">Mentorship for Acceleration (M4ACE)</strong> — helping people transition into tech through mentorship, structured learning paths, and career acceleration.
          </p>
          <p className="text-headline font-semibold text-[var(--foreground)]">
            I don&apos;t just deploy infrastructure. I build ecosystems.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
