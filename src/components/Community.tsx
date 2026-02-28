"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { scrollReveal, MOTION } from "@/lib/motion";

const impactStats = [
  { label: "Mentees supported", key: "mentees", target: 50 },
  { label: "Structured tracks", key: "tracks", target: 5 },
];

function useCountUp(end: number, duration: number, startOn: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!startOn) return;
    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const progress = Math.min((t - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, startOn]);
  return count;
}

function ImpactCounter({ target, label }: { target: number; label: string }) {
  const [inView, setInView] = useState(false);
  const count = useCountUp(target, 2000, inView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setInView(true)}
      transition={{ duration: MOTION.duration.slow, ease: MOTION.ease }}
      className="text-center"
    >
      <span className="block text-display font-bold text-zinc-100 tabular-nums">
        {count}+
      </span>
      <span className="block text-caption font-medium text-zinc-400 mt-2">{label}</span>
    </motion.div>
  );
}

export default function Community() {
  return (
    <section
      id="community"
      className="section-padding px-6 bg-zinc-900 dark:bg-zinc-950"
      aria-labelledby="community-heading"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0 }}
          className="text-center mb-20"
        >
          <p className="text-label font-medium uppercase tracking-widest text-zinc-400 mb-4">
            Impact outside work
          </p>
          <h2 id="community-heading" className="text-display font-bold text-zinc-100">
            M4ACE — Mentorship for Acceleration
          </h2>
        </motion.div>

        <motion.div
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.08 }}
          className="grid gap-10 sm:grid-cols-1 mb-20 max-w-2xl mx-auto"
        >
          <div className="rounded-2xl bg-white/[0.06] border border-zinc-700/50 p-8 backdrop-blur">
            <h3 className="text-title font-semibold text-zinc-100 mb-4">Mentorship & career transition</h3>
            <p className="text-body text-zinc-400 leading-relaxed">
              I co-lead M4ACE to help people transition into tech through structured 6-month learning programs, cloud engineering tracks, real-world project mentorship, and career readiness training. We focus on clarity, accountability, and partnership outreach.
            </p>
          </div>
        </motion.div>

        <motion.div
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.12 }}
          className="grid grid-cols-2 gap-8 rounded-2xl bg-white/[0.06] border border-zinc-700/50 p-10 max-w-xl mx-auto"
        >
          {impactStats.map((stat) => (
            <ImpactCounter key={stat.key} target={stat.target} label={stat.label} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
