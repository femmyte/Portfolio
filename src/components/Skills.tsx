"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { scrollReveal, staggerContainer, staggerItem } from "@/lib/motion";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding px-6 bg-[var(--muted)]/50 dark:bg-[var(--muted)]/30"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...scrollReveal} className="mb-16">
          <p className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-3">
            Tools & technologies
          </p>
          <h2 id="skills-heading" className="text-display font-bold text-[var(--foreground)]">
            Technical skills
          </h2>
        </motion.div>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={staggerItem}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 transition-shadow duration-300 hover:shadow-lg"
            >
              <h3 className="text-title font-semibold text-[var(--foreground)] mb-5">
                {group.title}
              </h3>
              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span className="font-medium text-[var(--card-foreground)] text-body">
                      {item.name}
                    </span>
                    <p className="text-caption text-[var(--muted-foreground)] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
