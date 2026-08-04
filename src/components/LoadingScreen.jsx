import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * A premium loading screen with custom terminal loading simulation, numbers incrementing, and progressive loading bars.
 */
export default function LoadingScreen({ onFinished }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const duration = 1000; // Total duration in ms
    const intervalTime = 12;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setPercent((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onFinished();
          }, 150);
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
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090B]"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248, 0.12) 0%, transparent 70%)'
        }}
      />
      
      {/* Central panel */}
      <div className="relative flex flex-col items-center max-w-sm w-full px-8 select-none">
        {/* Terminal Title */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 font-mono text-base font-medium tracking-wider text-zinc-100 flex items-center gap-2"
        >
          <span className="text-sky-400 font-bold">&gt;_</span>
          <span>emon_portfolio_sys.elf</span>
        </motion.div>

        {/* Loading Progress Bar Container */}
        <div className="h-[2px] w-full rounded-full bg-zinc-900 overflow-hidden relative">
          <div 
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-sky-400 via-violet-500 to-pink-500 transition-all ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Numeric progress & label */}
        <div className="mt-4 w-full flex items-center justify-between font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
          <span>Bootstrapping</span>
          <span>{Math.round(percent)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
