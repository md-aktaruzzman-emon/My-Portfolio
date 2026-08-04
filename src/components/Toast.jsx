import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

/**
 * Toast is a bottom-left notification message that fades in/out using Framer Motion.
 */
export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95, transition: { duration: 0.2 } }}
          className="fixed bottom-6 left-6 z-[99] flex items-center gap-3 rounded-lg border border-primary/20 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 shadow-xl shadow-primary/5 backdrop-blur-md"
        >
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Check className="h-3.5 w-3.5" />
          </div>
          <span className="font-sans font-medium tracking-wide">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
