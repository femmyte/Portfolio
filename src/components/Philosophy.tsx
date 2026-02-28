"use client";

import { motion } from "framer-motion";
import { scrollReveal, staggerContainer, staggerItem } from "@/lib/motion";

const principles = [
  "Design before deployment: map dependencies, failure modes, and scale before writing code or Terraform.",
  "Automate everything possible: if it runs more than once, it belongs in a pipeline or a module.",
  "Optimize for scale from day one: choose patterns and tools that grow with data and traffic.",
  "Document clearly: so the next person (or future you) can move fast.",
  "Build with security in mind: least privilege, encryption, audit trails from day one.",
  "Teach what you learn: write and share so others can adopt the same practices.",
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="section-padding px-6"
      aria-labelledby="philosophy-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.p
          {...scrollReveal}
          className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-4"
        >
          How I think
        </motion.p>
        <motion.h2
          id="philosophy-heading"
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.06 }}
          className="text-display font-bold text-[var(--foreground)] mb-14"
        >
          Engineering philosophy
        </motion.h2>
        <motion.ul
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-40px" }}
          className="space-y-6"
        >
          {principles.map((principle, i) => (
            <motion.li
              key={i}
              variants={staggerItem}
              className="flex gap-4 text-[var(--foreground)]"
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] flex items-center justify-center text-caption font-semibold">
                {i + 1}
              </span>
              <span className="text-body-lg text-[var(--card-foreground)] leading-relaxed pt-0.5">
                {principle}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
