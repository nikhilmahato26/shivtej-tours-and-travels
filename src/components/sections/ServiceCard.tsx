import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '@/types/travel';
import { buildWhatsAppUrl } from '@/config/business';
import { ServiceLucideIcon } from '@/components/common/IconMap';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-sand-border bg-white p-6 shadow-(--shadow-card) transition-shadow hover:border-gold/50 hover:shadow-(--shadow-card-hover) sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-saffron-soft text-saffron transition-colors duration-200 group-hover:bg-saffron group-hover:text-white">
            <ServiceLucideIcon name={service.icon} className="h-6 w-6" />
          </span>

          <ArrowUpRight
            className="h-5 w-5 text-sand-border transition-colors duration-200 group-hover:text-saffron"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-navy">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
          {service.description}
        </p>
      </div>

      <div className="mt-6 border-t border-sand-border/70 pt-5">
        <a
          href={buildWhatsAppUrl(service.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-navy/15 bg-ivory px-4 py-2.5 text-sm font-bold text-navy transition-all group-hover:border-saffron group-hover:bg-saffron group-hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Enquire Now</span>
        </a>
      </div>
    </motion.article>
  );
};
