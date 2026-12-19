import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const isServer = typeof window === "undefined";

/**
 * Fades content in as it scrolls into view. In the pre-rendered HTML the content is
 * plainly visible, so it never depends on JavaScript or on scrolling to be readable.
 */
export function Reveal({ children, delay = 0, y = 24, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (isServer) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(delay, 0.3), ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
