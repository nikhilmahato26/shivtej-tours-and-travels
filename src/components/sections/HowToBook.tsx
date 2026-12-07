import React from 'react';
import { CalendarCheck2, Car, ClipboardList, Info } from 'lucide-react';
import { HOW_TO_BOOK_STEPS } from '@/data/travelData';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '@/components/common/MotionPrimitives';

const stepIcons = [ClipboardList, Car, CalendarCheck2] as const;

export const HowToBook: React.FC = () => {
  return (
    <section
      id="how-to-book"
      aria-labelledby="how-to-book-heading"
      className="bg-ivory-deep/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Simple Enquiry Process"
          headingId="how-to-book-heading"
          title="How to Plan and Enquire"
          subtitle="Three straightforward steps to share your travel requirements with ShivTej Tours and Travels."
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_TO_BOOK_STEPS.map((step, index) => {
            const StepIcon = stepIcons[index] ?? ClipboardList;
            return (
              <StaggerItem key={step.stepNumber} className="h-full">
                <div className="relative flex h-full flex-col rounded-3xl border border-sand-border bg-white p-7 shadow-(--shadow-card)">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron-soft text-saffron">
                      <StepIcon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-gold/45">
                      {step.stepNumber}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-bold tracking-widest text-saffron uppercase">
                    Step {Number(step.stepNumber)}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Clear Clarification Note */}
        <RevealBlock delay={0.12} className="mx-auto mt-8 max-w-3xl">
          <div className="flex items-start gap-3 rounded-2xl border border-gold/35 bg-white px-5 py-4 text-sm text-charcoal shadow-xs">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-saffron"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="font-semibold text-navy">Please note:</strong>{' '}
              Submitting a travel enquiry via WhatsApp or our enquiry form shares
              your journey details with our team and is{' '}
              <span className="font-semibold">
                not an automatically confirmed booking
              </span>
              . Travel arrangements are finalized after speaking directly with our
              team.
            </p>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
