import React from 'react';
import { SERVICES_LIST } from '@/data/travelData';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import { ServiceCard } from './ServiceCard';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-ivory-deep/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Services"
          headingId="services-heading"
          title="Travel Solutions for Every Occasion"
          subtitle="Comfortable car rentals, sacred pilgrimage journeys, family tours and tailored travel arrangements starting from Solapur."
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
