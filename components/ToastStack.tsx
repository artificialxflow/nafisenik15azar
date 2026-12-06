'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';

export function ToastStack() {
  const { toasts, dismissToast } = useMaison();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 start-5 z-50 flex flex-col gap-2.5 max-w-sm"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-xl border border-[#C5A059]/35 bg-[#141414] px-4 py-3 text-sm text-[#FAF8F5] shadow-lg"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C5A059] text-[#141414]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="leading-snug">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-md p-1 text-[#A1A1AA] transition-colors hover:text-white"
              aria-label="بستن اعلان"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
