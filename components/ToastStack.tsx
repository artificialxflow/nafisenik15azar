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
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border border-[#DFB699]/35 bg-[#231D1F] px-4 py-3 text-sm text-[#FBF6F4] shadow-xl"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DFB699] to-[#C89572] text-[#231D1F]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="leading-snug">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-[#B6A7AA] transition-colors hover:text-white"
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
