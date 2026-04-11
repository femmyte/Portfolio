"use client";

import { motion } from "framer-motion";
import { workExperience } from "@/data/workExperience";
import { scrollReveal, staggerContainer, staggerItem } from "@/lib/motion";

export default function WorkExperience() {
  return (
    <section
      id="experience"
      className="section-padding px-6 bg-[var(--muted)]/50 dark:bg-[var(--muted)]/30"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div {...scrollReveal} className="mb-14">
          <p className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-3">
            Career
          </p>
          <h2 id="experience-heading" className="text-display font-bold text-[var(--foreground)]">
            Work experience
          </h2>
          <p className="mt-4 text-body text-[var(--muted-foreground)]">
            Summary aligned with my CV — full details in{" "}
            <a
              href="https://docs.google.com/document/d/15NiiuDwL8KiD1yCfY_h9KTskgVbzdxCMTHoVwdPxOxg/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-primary-600 dark:text-primary-400 font-medium"
            >
              my resume
            </a>
            .
          </p>
        </motion.div>

        <motion.ul
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-40px" }}
          className="space-y-10"
        >
          {workExperience.map((job) => (
            <motion.li
              key={job.id}
              variants={staggerItem}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-headline font-semibold text-[var(--foreground)]">
                    {job.role}
                  </h3>
                  <p className="text-body text-[var(--foreground)] mt-1">
                    {job.company}
                  </p>
                </div>
                <p className="text-caption text-[var(--muted-foreground)] sm:text-right shrink-0">
                  {job.location}
                  <span className="block sm:inline sm:before:content-['\00a0•\00a0']">
                    {job.period}
                  </span>
                </p>
              </div>
              {job.summary && (
                <p className="text-body text-[var(--card-foreground)] mb-4 leading-relaxed">
                  {job.summary}
                </p>
              )}
              <ul className="space-y-2 list-disc pl-5 text-body text-[var(--card-foreground)]">
                {job.highlights.map((line, i) => (
                  <li key={i} className="leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
