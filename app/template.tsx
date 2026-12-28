'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';

let clientNavigationsCount = 0;

export default function Template({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [isSubsequentNav] = useState(() => clientNavigationsCount > 0);

  useEffect(() => {
    clientNavigationsCount += 1;
  }, []);

  if (reduced || !isSubsequentNav) {
    return (
      <main id="main" className="site-main">
        {children}
      </main>
    );
  }

  return (
    <motion.main
      id="main"
      className="site-main route-transition-wrap"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: [0.19, 1, 0.22, 1] }}
    >
      <motion.div
        aria-hidden="true"
        className="route-shutter"
        initial={{ scaleX: 1, opacity: 1 }}
        animate={{ scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
      />
      {children}
    </motion.main>
  );
}
