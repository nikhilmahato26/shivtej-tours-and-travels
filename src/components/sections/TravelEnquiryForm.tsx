import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildEnquiryFormWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/config/business';
import {
  TRIP_TYPE_OPTIONS,
  VEHICLE_PREFERENCE_OPTIONS,
} from '@/data/travelData';
import type {
  TripTypeOption,
  VehiclePreferenceOption,
} from '@/types/travel';
import { SectionHeader } from '@/components/common/SectionHeader';
import { RevealBlock } from '@/components/common/MotionPrimitives';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';

const vehicleEnumValues = VEHICLE_PREFERENCE_OPTIONS as unknown as [
  VehiclePreferenceOption,
  ...VehiclePreferenceOption[],
];
const tripTypeEnumValues = TRIP_TYPE_OPTIONS as unknown as [
  TripTypeOption,
  ...TripTypeOption[],
];

const travelEnquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name (at least 2 characters).')
      .max(80, 'Full name should be 80 characters or fewer.'),
    phoneNumber: z
      .string()
      .trim()
      .refine((val) => {
        const digits = val.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 13;
      }, 'Please enter a valid 10-digit mobile number (e.g. +91 98XXXXXXXX).'),
    pickupLocation: z
      .string()
      .trim()
      .min(2, 'Please specify your pickup location.'),
    destination: z
      .string()
      .trim()
      .min(2, 'Please enter your destination or travel route.'),
    journeyDate: z
      .string()
      .min(1, 'Please select your journey start date.'),
    returnDate: z.string().optional(),
    vehiclePreference: z.enum(vehicleEnumValues, {
      errorMap: () => ({ message: 'Please select a vehicle preference.' }),
    }),
    passengerCount: z
      .string()
      .trim()
      .refine((val) => {
        const parsed = Number(val);
        return Number.isInteger(parsed) && parsed >= 1 && parsed <= 100;
      }, 'Please enter a valid number of passengers (1 or more).'),
    tripType: z.enum(tripTypeEnumValues, {
      errorMap: () => ({ message: 'Please select a trip type.' }),
    }),
    additionalRequirements: z
      .string()
      .max(600, 'Additional requirements should be 600 characters or fewer.')
      .optional(),
  })
  .refine(
    (data) => {
      if (!data.returnDate || !data.journeyDate) return true;
      return data.returnDate >= data.journeyDate;
    },
    {
      message: 'Return date cannot be earlier than the journey date.',
      path: ['returnDate'],
    },
  );

type EnquiryFormValues = z.infer<typeof travelEnquirySchema>;

interface TravelEnquiryFormProps {
  prefilledDestination?: string;
  prefilledVehicle?: VehiclePreferenceOption;
}

export const TravelEnquiryForm: React.FC<TravelEnquiryFormProps> = ({
  prefilledDestination,
  prefilledVehicle,
}) => {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(travelEnquirySchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      pickupLocation: 'Solapur',
      destination: '',
      journeyDate: '',
      returnDate: '',
      vehiclePreference: 'Any Suitable Vehicle',
      passengerCount: '4',
      tripType: 'Family Tour',
      additionalRequirements: '',
    },
  });

  const watchedJourneyDate = watch('journeyDate');

  useEffect(() => {
    if (prefilledDestination) {
      setValue('destination', prefilledDestination, { shouldValidate: true });
    }
  }, [prefilledDestination, setValue]);

  useEffect(() => {
    if (prefilledVehicle) {
      setValue('vehiclePreference', prefilledVehicle, { shouldValidate: true });
    }
  }, [prefilledVehicle, setValue]);

  const errorEntries = Object.entries(errors);

  const onInvalid = () => {
    setSubmittedUrl(null);
    setTimeout(() => {
      errorSummaryRef.current?.focus();
    }, 10);
  };

  const onValidSubmit = (values: EnquiryFormValues) => {
    const message = buildEnquiryFormWhatsAppMessage({
      fullName: values.fullName,
      phoneNumber: values.phoneNumber,
      pickupLocation: values.pickupLocation,
      destination: values.destination,
      journeyDate: values.journeyDate,
      returnDate: values.returnDate || undefined,
      vehiclePreference: values.vehiclePreference,
      passengerCount: values.passengerCount,
      tripType: values.tripType,
      additionalRequirements: values.additionalRequirements || undefined,
    });

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border border-sand-border bg-ivory/50 px-4 py-3 text-sm text-charcoal placeholder:text-slate-muted/70 transition-colors focus:border-navy focus:bg-white focus:outline-hidden';
  const inputErrorClass =
    'border-red-600 bg-red-50/40 focus:border-red-700';

  return (
    <section
      id="enquiry-form"
      aria-labelledby="enquiry-heading"
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Book Your Journey"
          headingId="enquiry-heading"
          title="Where Would You Like to Travel?"
          subtitle="Share your journey details below to prepare a structured travel enquiry directly with ShivTej Tours and Travels on WhatsApp."
        />

        <RevealBlock className="mt-10 rounded-3xl border border-sand-border bg-white p-6 shadow-(--shadow-card) sm:p-10">
          {/* Accessible Error Summary */}
          {errorEntries.length > 0 && (
            <div
              ref={errorSummaryRef}
              role="alert"
              tabIndex={-1}
              aria-labelledby="form-error-summary-title"
              className="mb-7 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-900 focus:outline-hidden"
            >
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                  aria-hidden="true"
                />
                <div>
                  <h3
                    id="form-error-summary-title"
                    className="font-display text-sm font-bold text-red-900"
                  >
                    Please review the following fields before submitting:
                  </h3>
                  <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs text-red-800">
                    {errorEntries.map(([field, err]) => (
                      <li key={field}>
                        <a
                          href={`#field-${field}`}
                          className="underline hover:text-red-950"
                        >
                          {err?.message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Redirect Confirmation Banner */}
          {submittedUrl && (
            <div
              role="status"
              aria-live="polite"
              className="mb-7 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-emerald-950">
                      Redirecting you to WhatsApp
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                      Your travel enquiry message for{' '}
                      <strong>{BUSINESS_CONFIG.name}</strong> has been prepared
                      and opened in WhatsApp ({BUSINESS_CONFIG.phoneDisplay}). If
                      WhatsApp did not open automatically, click the button
                      beside this notice.
                    </p>
                    <p className="mt-1.5 text-xs text-emerald-800">
                      Note: Sending an enquiry does not automatically confirm a
                      booking, and form entries are not stored on a server.
                    </p>
                  </div>
                </div>

                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#187A45] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#146539]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit(onValidSubmit, onInvalid)}
            noValidate
            className="space-y-6"
          >
            {/* Row 1: Full Name + Phone Number */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="field-fullName"
                  className="block text-sm font-semibold text-navy"
                >
                  Full Name <span className="text-saffron">*</span>
                </label>
                <input
                  id="field-fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? 'error-fullName' : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.fullName ? inputErrorClass : ''
                  }`}
                  {...register('fullName')}
                />
                {errors.fullName && (
                  <p
                    id="error-fullName"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="field-phoneNumber"
                  className="block text-sm font-semibold text-navy"
                >
                  Phone Number <span className="text-saffron">*</span>
                </label>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="field-phoneNumber"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    aria-describedby={
                      errors.phoneNumber ? 'error-phoneNumber' : undefined
                    }
                    className={`${inputBaseClass} pl-10 ${
                      errors.phoneNumber ? inputErrorClass : ''
                    }`}
                    {...register('phoneNumber')}
                  />
                </div>
                {errors.phoneNumber && (
                  <p
                    id="error-phoneNumber"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Pickup Location + Destination */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="field-pickupLocation"
                  className="block text-sm font-semibold text-navy"
                >
                  Pickup Location <span className="text-saffron">*</span>
                </label>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron"
                    aria-hidden="true"
                  />
                  <input
                    id="field-pickupLocation"
                    type="text"
                    placeholder="Solapur"
                    aria-invalid={Boolean(errors.pickupLocation)}
                    aria-describedby={
                      errors.pickupLocation ? 'error-pickupLocation' : undefined
                    }
                    className={`${inputBaseClass} pl-10 ${
                      errors.pickupLocation ? inputErrorClass : ''
                    }`}
                    {...register('pickupLocation')}
                  />
                </div>
                {errors.pickupLocation && (
                  <p
                    id="error-pickupLocation"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.pickupLocation.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="field-destination"
                  className="block text-sm font-semibold text-navy"
                >
                  Destination <span className="text-saffron">*</span>
                </label>
                <input
                  id="field-destination"
                  type="text"
                  placeholder="e.g., Akkalkot, Tuljapur, Pune, Hyderabad"
                  aria-invalid={Boolean(errors.destination)}
                  aria-describedby={
                    errors.destination ? 'error-destination' : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.destination ? inputErrorClass : ''
                  }`}
                  {...register('destination')}
                />
                {errors.destination && (
                  <p
                    id="error-destination"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.destination.message}
                  </p>
                )}
              </div>
            </div>

            {/* Row 3: Journey Date + Return Date */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="field-journeyDate"
                  className="block text-sm font-semibold text-navy"
                >
                  Journey Date <span className="text-saffron">*</span>
                </label>
                <div className="relative">
                  <Calendar
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="field-journeyDate"
                    type="date"
                    min={todayIso}
                    aria-invalid={Boolean(errors.journeyDate)}
                    aria-describedby={
                      errors.journeyDate ? 'error-journeyDate' : undefined
                    }
                    className={`${inputBaseClass} pl-10 ${
                      errors.journeyDate ? inputErrorClass : ''
                    }`}
                    {...register('journeyDate')}
                  />
                </div>
                {errors.journeyDate && (
                  <p
                    id="error-journeyDate"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.journeyDate.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="field-returnDate"
                  className="block text-sm font-semibold text-navy"
                >
                  Return Date{' '}
                  <span className="text-xs font-normal text-slate-muted">
                    (Optional)
                  </span>
                </label>
                <div className="relative">
                  <Calendar
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="field-returnDate"
                    type="date"
                    min={watchedJourneyDate || todayIso}
                    aria-invalid={Boolean(errors.returnDate)}
                    aria-describedby={
                      errors.returnDate ? 'error-returnDate' : undefined
                    }
                    className={`${inputBaseClass} pl-10 ${
                      errors.returnDate ? inputErrorClass : ''
                    }`}
                    {...register('returnDate')}
                  />
                </div>
                {errors.returnDate && (
                  <p
                    id="error-returnDate"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.returnDate.message}
                  </p>
                )}
              </div>
            </div>

            {/* Row 4: Vehicle Preference + Number of Passengers + Trip Type */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="field-vehiclePreference"
                  className="block text-sm font-semibold text-navy"
                >
                  Vehicle Preference <span className="text-saffron">*</span>
                </label>
                <select
                  id="field-vehiclePreference"
                  aria-invalid={Boolean(errors.vehiclePreference)}
                  aria-describedby={
                    errors.vehiclePreference
                      ? 'error-vehiclePreference'
                      : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.vehiclePreference ? inputErrorClass : ''
                  }`}
                  {...register('vehiclePreference')}
                >
                  {VEHICLE_PREFERENCE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.vehiclePreference && (
                  <p
                    id="error-vehiclePreference"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.vehiclePreference.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="field-passengerCount"
                  className="block text-sm font-semibold text-navy"
                >
                  Number of Passengers <span className="text-saffron">*</span>
                </label>
                <div className="relative">
                  <Users
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="field-passengerCount"
                    type="number"
                    min={1}
                    max={100}
                    inputMode="numeric"
                    aria-invalid={Boolean(errors.passengerCount)}
                    aria-describedby={
                      errors.passengerCount ? 'error-passengerCount' : undefined
                    }
                    className={`${inputBaseClass} pl-10 ${
                      errors.passengerCount ? inputErrorClass : ''
                    }`}
                    {...register('passengerCount')}
                  />
                </div>
                {errors.passengerCount && (
                  <p
                    id="error-passengerCount"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.passengerCount.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="field-tripType"
                  className="block text-sm font-semibold text-navy"
                >
                  Trip Type <span className="text-saffron">*</span>
                </label>
                <select
                  id="field-tripType"
                  aria-invalid={Boolean(errors.tripType)}
                  aria-describedby={
                    errors.tripType ? 'error-tripType' : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.tripType ? inputErrorClass : ''
                  }`}
                  {...register('tripType')}
                >
                  {TRIP_TYPE_OPTIONS.map((typeOption) => (
                    <option key={typeOption} value={typeOption}>
                      {typeOption}
                    </option>
                  ))}
                </select>
                {errors.tripType && (
                  <p
                    id="error-tripType"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.tripType.message}
                  </p>
                )}
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label
                htmlFor="field-additionalRequirements"
                className="block text-sm font-semibold text-navy"
              >
                Additional Requirements{' '}
                <span className="text-xs font-normal text-slate-muted">
                  (Optional)
                </span>
              </label>
              <textarea
                id="field-additionalRequirements"
                rows={3}
                placeholder="Share pickup timing, multi-stop pilgrimage route notes, luggage details, or specific vehicle preferences..."
                aria-invalid={Boolean(errors.additionalRequirements)}
                aria-describedby={
                  errors.additionalRequirements
                    ? 'error-additionalRequirements'
                    : undefined
                }
                className={`${inputBaseClass} resize-y ${
                  errors.additionalRequirements ? inputErrorClass : ''
                }`}
                {...register('additionalRequirements')}
              />
              {errors.additionalRequirements && (
                <p
                  id="error-additionalRequirements"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-700"
                >
                  {errors.additionalRequirements.message}
                </p>
              )}
            </div>

            {/* Submit Bar */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-sand-border pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-slate-muted">
                Clicking submit sends your enquiry details directly to WhatsApp (
                {BUSINESS_CONFIG.phoneDisplay}). Enquiries are not automatically
                confirmed bookings.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-saffron px-7 py-3.5 text-base font-bold text-white shadow-md transition-all hover:bg-saffron-hover hover:shadow-lg disabled:opacity-60 sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Send Enquiry via WhatsApp</span>
              </button>
            </div>
          </form>
        </RevealBlock>
      </div>
    </section>
  );
};
