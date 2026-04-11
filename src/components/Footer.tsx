"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { scrollReveal } from "@/lib/motion";

const footerNav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#production", label: "Production" },
  { href: "#skills", label: "Technical" },
  { href: "#soft-skills", label: "Soft skills" },
  { href: "#contact", label: "Contact" },
];

const socialPlaceholders = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sanyaoluadefemi/", external: true },
  { label: "Twitter", href: "https://twitter.com/Femmyte1", external: true },
  { label: "GitHub", href: "https://github.com/femmyte", external: true },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-[var(--border)] bg-[var(--muted)]/30 dark:bg-[var(--muted)]/50"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            {...scrollReveal}
            className="lg:col-span-2"
          >
            <p className="text-body-lg text-[var(--foreground)] font-medium mb-2">
              Adefemi Sanyaolu
            </p>
            <p className="text-body text-[var(--muted-foreground)] leading-relaxed max-w-md">
              Cloud, Data & Fullstack Engineer. SaaS system builder and platform engineer. I design systems that scale and build people who do too — production-grade infrastructure and mentorship.
            </p>
          </motion.div>

          <motion.div
            {...scrollReveal}
            transition={{ ...scrollReveal.transition, delay: 0.06 }}
          >
            <p className="text-label font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-4">
              Navigate
            </p>
            <ul className="space-y-2">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-[var(--foreground)] hover:text-[var(--muted-foreground)] transition-colors duration-300 link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...scrollReveal}
            transition={{ ...scrollReveal.transition, delay: 0.08 }}
          >
            <p className="text-label font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-4">
              Connect
            </p>
            <ul className="space-y-2">
              {socialPlaceholders.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-body text-[var(--foreground)] hover:text-[var(--muted-foreground)] transition-colors duration-300 link-underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-caption text-[var(--muted-foreground)]">
              <a href="mailto:adefemi.sanyaolu@m4ace.com" className="hover:text-[var(--foreground)] transition-colors link-underline">
                adefemi.sanyaolu@m4ace.com
              </a>
            </p>
          </motion.div>
        </div>

        <motion.div
          {...scrollReveal}
          transition={{ ...scrollReveal.transition, delay: 0.1 }}
          className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-caption text-[var(--muted-foreground)]">
            © {year} Adefemi Sanyaolu. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
