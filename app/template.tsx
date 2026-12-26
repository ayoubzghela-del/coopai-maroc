"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className="page-transition-stage">{children}</div>;
  }

  return (
    <div className="page-transition-perspective">
      <motion.div
        className="page-transition-stage"
        initial={{ opacity: 0, y: 26, scale: 0.975, rotateX: 7, rotateY: -1.2, filter: "blur(10px)", transformPerspective: 1400 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "50% 0%" }}
      >
        <motion.div
          aria-hidden="true"
          className="page-transition-flare"
          initial={{ opacity: 0.7, scaleX: 0.35 }}
          animate={{ opacity: 0, scaleX: 1.25 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
        {children}
      </motion.div>
    </div>
  );
}
