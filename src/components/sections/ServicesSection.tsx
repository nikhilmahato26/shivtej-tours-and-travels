import React from 'react';
import { SERVICES_LIST, SERVICES_TRUST_HIGHLIGHTS } from '@/data/travelData';
import { PageHeaderBanner } from '@/components/common/PageHeaderBanner';
import { TrustRibbon } from '@/components/common/TrustRibbon';
import {
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import { ServiceCard } from './ServiceCard';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-white"
    >
      <PageHeaderBanner
        title="Our Services"
        breadcrumbLabel="Our Services"
        headingId="services-heading"
      />

      <div className="mx-auto max-w-7xl px-4 pt-4 pb-14 sm:px-6 lg:px-8 lg:pb-16">
        <RevealBlock className="mx-auto max-w-2xl text-center">
          <h3 className="font-display text-2xl font-extrabold italic tracking-tight text-navy sm:text-3xl lg:text-4xl">
            Travel Solutions for Every Journey
          </h3>
          <p className="mt-2.5 text-sm font-medium text-slate-muted sm:text-base">
            A complete range of travel services tailored to your needs.
          </p>
        </RevealBlock>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES_LIST.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <TrustRibbon items={SERVICES_TRUST_HIGHLIGHTS} />
    </section>
  );
};
