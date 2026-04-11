"use client";

import { motion } from "framer-motion";
import { softSkills } from "@/data/softSkills";
import { scrollReveal, staggerContainer, staggerItem } from "@/lib/motion";

export default function SoftSkills() {
  return (
    <section
      id="soft-skills"
      className="section-padding px-6"
      aria-labelledby="soft-skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollReveal} className="mb-16">
          <p className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-3">
            How I work
          </p>
          <h2 id="soft-skills-heading" className="text-display font-bold text-[var(--foreground)]">
            Soft skills
          </h2>
        </motion.div>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {softSkills.map((skill) => (
            <motion.div
              key={skill.title}
              variants={staggerItem}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-shadow duration-300 hover:shadow-lg"
            >
              <h3 className="text-title font-semibold text-[var(--foreground)] mb-2">
                {skill.title}
              </h3>
              <p className="text-caption text-[var(--muted-foreground)] leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
