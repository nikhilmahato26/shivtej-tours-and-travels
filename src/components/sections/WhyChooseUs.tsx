import React from 'react';
import { WHY_CHOOSE_ITEMS } from '@/data/travelData';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ServiceLucideIcon } from '@/components/common/IconMap';
import {
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Choose ShivTej Tours and Travels"
          headingId="why-choose-heading"
          title="Making Every Journey Comfortable"
          subtitle="Thoughtful travel options from Solapur built around family comfort, sacred journeys, and outstation connectivity."
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <StaggerItem key={item.id}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-sand-border bg-white p-6 shadow-xs transition-all hover:border-gold/50 hover:shadow-(--shadow-card)">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-saffron">
                  <ServiceLucideIcon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
