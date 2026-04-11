"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { MOTION } from "@/lib/motion";

const CV_URL =
  "https://docs.google.com/document/d/15NiiuDwL8KiD1yCfY_h9KTskgVbzdxCMTHoVwdPxOxg/edit?usp=sharing";

const ROLES = ["Cloud Engineer", "Fullstack Developer", "Data Engineer"];

function TypingRole() {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(ROLES[0]);
  const timersRef = useRef<{ typeIn?: ReturnType<typeof setInterval>; hold?: ReturnType<typeof setTimeout>; typeOut?: ReturnType<typeof setInterval> }>({});

  useEffect(() => {
    const role = ROLES[index];
    let charIndex = 0;
    setDisplay("");
    timersRef.current.typeIn = setInterval(() => {
      if (charIndex <= role.length) {
        setDisplay(role.slice(0, charIndex));
        charIndex++;
      } else {
        if (timersRef.current.typeIn) clearInterval(timersRef.current.typeIn);
        timersRef.current.hold = setTimeout(() => {
          timersRef.current.typeOut = setInterval(() => {
            if (charIndex >= 0) {
              setDisplay(role.slice(0, charIndex));
              charIndex--;
            } else {
              if (timersRef.current.typeOut) clearInterval(timersRef.current.typeOut);
              setIndex((i) => (i + 1) % ROLES.length);
            }
          }, 40);
        }, 1200);
      }
    }, 80);
    return () => {
      if (timersRef.current.typeIn) clearInterval(timersRef.current.typeIn);
      if (timersRef.current.hold) clearTimeout(timersRef.current.hold);
      if (timersRef.current.typeOut) clearInterval(timersRef.current.typeOut);
    };
  }, [index]);

  return (
    <span className="inline-block min-w-[2ch]">
      <span className="bg-gradient-to-r from-primary-600 to-primary-500 dark:from-primary-400 dark:to-primary-300 bg-clip-text text-transparent font-semibold">
        {display}
      </span>
      <span
        className="inline-block w-0.5 h-[0.9em] bg-primary-500 dark:bg-primary-400 ml-0.5 align-middle animate-[cursor-blink_1s_step-end_infinite]"
        aria-hidden
      />
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-24 overflow-hidden"
      aria-label="Introduction"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <HeroBackground />
      </div>

      <div className="mx-auto max-w-6xl w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-16">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION.duration.slow, ease: MOTION.ease }}
            className="text-label font-medium uppercase tracking-widest text-[var(--muted-foreground)] mb-5"
          >
            Cloud, Data & Fullstack Engineer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION.duration.slow, ease: MOTION.ease, delay: 0.08 }}
            className="text-display-lg font-bold text-[var(--foreground)] mb-6"
          >
            I design cloud systems that scale — and build people that do too.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION.duration.slow, ease: MOTION.ease, delay: 0.14 }}
            className="text-body-lg text-[var(--muted-foreground)] mb-4"
          >
            I&apos;m Adefemi Sanyaolu — fullstack, platform, and data engineer. I build production-grade systems with{" "}
            <strong className="font-medium text-[var(--foreground)]">Next.js</strong>,{" "}
            <strong className="font-medium text-[var(--foreground)]">React</strong>, and AWS —{" "}
            <strong className="font-medium text-[var(--foreground)]">Lambda</strong>,{" "}
            <strong className="font-medium text-[var(--foreground)]">API Gateway</strong>,{" "}
            <strong className="font-medium text-[var(--foreground)]">DynamoDB</strong>, and more — for SaaS, data platforms, and infrastructure used by real organizations. I also mentor the next generation through M4ACE.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION.duration.slow, ease: MOTION.ease, delay: 0.2 }}
            className="text-body text-[var(--muted-foreground)] mb-12 flex flex-wrap items-baseline gap-1"
          >
            <span>Focus:</span>
            <TypingRole />
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION.duration.slow, ease: MOTION.ease, delay: 0.26 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="#projects"
              className="btn-primary"
            >
              View my architecture projects
            </Link>
            <Link
              href="#community"
              className="btn-secondary"
            >
              See my community impact
            </Link>
            <Link
              href="#contact"
              className="btn-ghost"
            >
              Work with me
            </Link>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              View my CV
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: MOTION.duration.slower, ease: MOTION.ease, delay: 0.2 }}
          className="relative flex-shrink-0 w-full max-w-sm lg:max-w-md aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--border)] shadow-2xl bg-[var(--muted)]"
        >
          <Image
            src="/sanyaolu-adefemi.jpg"
            alt="Adefemi Sanyaolu - Cloud, Data & Fullstack Engineer"
            fill
            sizes="(max-width: 1024px) 100vw, 28rem"
            className="object-cover object-top"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}

function HeroBackground() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]">
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary-500/[0.04] blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] rounded-full bg-primary-700/[0.04] blur-3xl" />
    </div>
  );
}
