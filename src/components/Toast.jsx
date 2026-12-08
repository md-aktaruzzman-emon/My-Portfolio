import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

/**
 * Accessible status toast notification rendered at bottom-left.
 */
export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(onClose, 2800);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96, transition: { duration: 0.2 } }}
          className="no-print fixed bottom-6 left-6 z-[99] flex items-center gap-3 rounded-lg border border-border-strong bg-surface px-4 py-3 text-sm text-text-main shadow-xl"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-soft text-primary shrink-0">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <span className="font-sans font-medium">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
