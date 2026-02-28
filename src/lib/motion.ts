/**
 * Central motion config for consistent animation timing across the site.
 * Cubic-bezier for premium, smooth transitions.
 */

export const MOTION = {
  duration: {
    fast: 0.2,
    normal: 0.5,
    slow: 0.7,
    slower: 0.9,
  },
  ease: [0.25, 0.46, 0.45, 0.94] as const,
  easeOut: [0.33, 1, 0.68, 1] as const,
} as const;

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: MOTION.duration.slow, ease: MOTION.ease },
};

export const scrollReveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: MOTION.duration.slow, ease: MOTION.ease },
};

export function scrollRevealWithDelay(delay = 0) {
  return {
    ...scrollReveal,
    transition: { duration: MOTION.duration.slow, ease: MOTION.ease, delay },
  };
}

export const staggerContainer = {
  initial: {},
  whileInView: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
  viewport: { once: true, margin: "-40px" },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: MOTION.duration.normal, ease: MOTION.ease },
};

export const cardHover = {
  scale: 1.02,
  transition: { duration: MOTION.duration.fast, ease: MOTION.ease },
};

export const cardTap = {
  scale: 0.98,
  transition: { duration: MOTION.duration.fast, ease: MOTION.ease },
};
