"use client";

import { motion } from "framer-motion";
import { scrollReveal, scrollRevealWithDelay } from "@/lib/motion";

const LINKEDIN_URL = "https://www.linkedin.com/in/sanyaoluadefemi/";

export default function Contact() {
  return (
    <section id="contact" className="section-padding px-6" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-2xl text-center">
        <motion.p
          {...scrollReveal}
          className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-4"
        >
          Contact
        </motion.p>
        <motion.h2
          id="contact-heading"
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.06 }}
          className="text-display font-bold text-[var(--foreground)] mb-6"
        >
          Work with me
        </motion.h2>
        <motion.p
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.1 }}
          className="text-body-lg text-[var(--muted-foreground)] mb-4"
        >
          I&apos;m actively seeking opportunities where I can contribute to scalable cloud systems, build and optimize data platforms, and work in globally distributed teams — while continuing to mentor and build impact communities.
        </motion.p>
        <motion.p
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.14 }}
          className="text-body text-[var(--muted-foreground)] mb-12"
        >
          I bring not just technical skill — but initiative, ownership, and long-term thinking. Open to roles and collaborations in the US, UK, and EU.
        </motion.p>
        <motion.div
          {...scrollRevealWithDelay(0.18)}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="mailto:adefemi.sanyaolu@m4ace.com" className="btn-primary">
            Email me
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
