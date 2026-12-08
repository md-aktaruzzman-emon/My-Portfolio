import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Initial boot-up loading animation requested by the portfolio owner,
 * styled with the unified accent token and reduced-motion friendly timing.
 */
export default function LoadingScreen({ onFinished }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPercent(100);
      const quickTimer = setTimeout(onFinished, 120);
      return () => clearTimeout(quickTimer);
    }

    const duration = 900;
    const intervalTime = 15;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setPercent((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onFinished, 140);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="relative flex flex-col items-center max-w-sm w-full px-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 font-mono text-base font-medium tracking-wider text-text-main flex items-center gap-2"
        >
          <span className="text-primary font-bold" aria-hidden="true">&gt;_</span>
          <span>emon_portfolio_sys.elf</span>
        </motion.div>

        <div className="h-[2px] w-full rounded-full bg-border-subtle overflow-hidden relative">
          <div
            className="absolute left-0 top-0 bottom-0 bg-primary transition-all ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="mt-4 w-full flex items-center justify-between font-mono text-xs text-text-muted uppercase tracking-widest">
          <span>Bootstrapping</span>
          <span className="tabular-nums">{Math.round(percent)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
