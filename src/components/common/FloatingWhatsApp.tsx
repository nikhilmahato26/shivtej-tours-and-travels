import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildWhatsAppUrl } from '@/config/business';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <motion.a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp with ShivTej Tours and Travels"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 14 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.28 }}
        className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-emerald-700/20 bg-[#187A45] px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#146539] focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </motion.a>
    </div>
  );
};
