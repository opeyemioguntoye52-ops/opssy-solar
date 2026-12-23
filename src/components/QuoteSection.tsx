import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY, LAGOS_AREAS, PropertyType } from '../data/siteData';

export interface QuotePrefill {
  propertyType: PropertyType;
  note: string;
  key: number;
}

interface QuoteSectionProps {
  prefill: QuotePrefill | null;
}

interface FormValues {
  name: string;
  phone: string;
  area: string;
  propertyType: PropertyType;
  challenge: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  area?: string;
  challenge?: string;
}

const PROPERTY_TYPES: PropertyType[] = ['Home', 'Office', 'Shop'];

function validatePhone(value: string): boolean {
  const digits = value.replace(/[\s\-()]/g, '');
  if (/^\+234[0-9]{10}$/.test(digits)) return true;
  if (/^234[0-9]{10}$/.test(digits)) return true;
  if (/^0[789][01][0-9]{8}$/.test(digits)) return true;
  return /^[0-9]{10,14}$/.test(digits);
}

export function QuoteSection({ prefill }: QuoteSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    area: '',
    propertyType: 'Home',
    challenge: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(null);
    setValues((prev) => ({
      ...prev,
      propertyType: prefill.propertyType,
      challenge: prefill.note
        ? `Interested in ${prefill.note}. Appliances I want to power: `
        : prev.challenge,
    }));
    setErrors((prev) => ({ ...prev, challenge: undefined }));
  }, [prefill]);

  const validate = (draft: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!draft.name.trim() || draft.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!draft.phone.trim()) {
      nextErrors.phone = 'Please enter a phone or WhatsApp number.';
    } else if (!validatePhone(draft.phone.trim())) {
      nextErrors.phone = 'Enter a valid Nigerian phone number (for example 0813 949 6263).';
    }

    if (!draft.area.trim() || draft.area.trim().length < 2) {
      nextErrors.area = 'Please enter your area in Lagos.';
    }

    if (!draft.challenge.trim() || draft.challenge.trim().length < 8) {
      nextErrors.challenge = 'Briefly list your power issue or the appliances you want to run.';
    }

    return nextErrors;
  };

  const handleChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (errors[field as keyof FormErrors]) {
      const rechecked = validate(updated);
      setErrors((prev) => ({
        ...prev,
        [field]: rechecked[field as keyof FormErrors],
      }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmitted({ ...values });
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues({
      name: '',
      phone: '',
      area: '',
      propertyType: 'Home',
      challenge: '',
    });
    setErrors({});
  };

  const buildWhatsAppSummary = (record: FormValues) => {
    const message = [
      'Hello Opssy Solar, I requested a solar quote:',
      `Name: ${record.name}`,
      `Phone: ${record.phone}`,
      `Location: ${record.area}, Lagos`,
      `Property Type: ${record.propertyType}`,
      `Power Needs: ${record.challenge}`,
    ].join('\n');
    return `${COMPANY.whatsappBase}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="quote" className="bg-[#f4f7fb] py-20 text-[#072463] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Editorial Contact Block */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0e43a6]">
              Request a Quote
            </p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#041a4b]">
              Tell us what you want to keep running
            </h2>
            <p className="mt-4 max-w-[440px] text-[15px] leading-[1.65] text-[#344767]">
              Share your area in Lagos and the appliances that matter most to you. Our Oshodi team will reply with an honest system size and clear written quote—no guesswork or hidden installation fees.
            </p>

            <div className="mt-9 divide-y divide-[#d8e2f0] border-y border-[#d8e2f0] text-[15px]">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#0e43a6]"
              >
                <span className="flex items-center gap-3 text-[#344767]">
                  <Phone className="h-4 w-4 text-[#0e43a6]" aria-hidden="true" />
                  <span>Call Directly</span>
                </span>
                <span className="font-semibold tabular-nums text-[#041a4b]">
                  {COMPANY.phoneDisplay}
                </span>
              </a>

              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#0e43a6]"
              >
                <span className="flex items-center gap-3 text-[#344767]">
                  <MessageCircle className="h-4 w-4 text-[#0e43a6]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </span>
                <span className="font-semibold text-[#041a4b]">Chat with our engineer</span>
              </a>

              <a
                href={COMPANY.emailHref}
                className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#0e43a6]"
              >
                <span className="flex items-center gap-3 text-[#344767]">
                  <Mail className="h-4 w-4 text-[#0e43a6]" aria-hidden="true" />
                  <span>Email</span>
                </span>
                <span className="font-semibold text-[#041a4b]">{COMPANY.email}</span>
              </a>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-3 text-[#344767]">
                  <MapPin className="h-4 w-4 text-[#0e43a6]" aria-hidden="true" />
                  <span>Base Location</span>
                </span>
                <span className="text-right font-medium text-[#041a4b]">{COMPANY.location}</span>
              </div>
            </div>

            <p className="mt-5 text-[13px] text-[#5c6f8e]">
              Working hours: {COMPANY.hours} · Site visits across {COMPANY.serviceArea}
            </p>
          </div>

          {/* Right Clean Validated Quote Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#d8e2f0] bg-white p-6 sm:p-9 lg:p-10">
              {submitted ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-center gap-3 text-[#0e43a6]">
                    <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                    <span className="text-[13px] font-semibold tracking-[0.03em]">
                      Quote Inquiry Received
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#041a4b]">
                    Thank you, {submitted.name}.
                  </h3>

                  <p className="mt-2 max-w-[500px] text-[15px] leading-[1.6] text-[#344767]">
                    Your request for a {submitted.propertyType.toLowerCase()} system in{' '}
                    <span className="font-medium text-[#041a4b]">{submitted.area}</span> is ready. An Opssy Solar engineer will call or message{' '}
                    <span className="font-medium tabular-nums text-[#041a4b]">{submitted.phone}</span> shortly.
                  </p>

                  <dl className="mt-6 space-y-2.5 border-y border-[#e6ecf5] py-5 text-[14px]">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-[#5c6f8e]">Property Type</dt>
                      <dd className="font-medium text-[#041a4b]">{submitted.propertyType}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-[#5c6f8e]">Lagos Area</dt>
                      <dd className="font-medium text-[#041a4b]">{submitted.area}</dd>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="shrink-0 text-[#5c6f8e]">Power Needs</dt>
                      <dd className="max-w-[380px] text-left font-medium text-[#041a4b] sm:text-right">
                        {submitted.challenge}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppSummary(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#041a4b] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0e43a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e43a6]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Details on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer whitespace-nowrap rounded-full border border-[#d8e2f0] px-5 py-3.5 text-[14px] font-medium text-[#344767] transition-colors hover:border-[#041a4b] hover:text-[#041a4b]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-[13px] font-semibold text-[#041a4b]"
                      >
                        Full Name
                      </label>
                      <input
                        id="quote-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="e.g. Chidi Okafor"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'quote-name-error' : undefined}
                        className={`mt-2 block w-full rounded-[12px] border bg-[#f4f7fb] px-4 py-3 text-[15px] text-[#041a4b] placeholder:text-[#7c8ea8] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-[#b42318] focus:ring-[#b42318]/20'
                            : 'border-[#d8e2f0] focus:border-[#0e43a6] focus:ring-[#0e43a6]/15'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="quote-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#b42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-[13px] font-semibold text-[#041a4b]"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="e.g. 0813 949 6263"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                        className={`mt-2 block w-full rounded-[12px] border bg-[#f4f7fb] px-4 py-3 text-[15px] tabular-nums text-[#041a4b] placeholder:text-[#7c8ea8] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-[#b42318] focus:ring-[#b42318]/20'
                            : 'border-[#d8e2f0] focus:border-[#0e43a6] focus:ring-[#0e43a6]/15'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="quote-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#b42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Location / Area in Lagos */}
                    <div>
                      <label
                        htmlFor="quote-area"
                        className="block text-[13px] font-semibold text-[#041a4b]"
                      >
                        Location / Area in Lagos
                      </label>
                      <input
                        id="quote-area"
                        name="area"
                        type="text"
                        list="lagos-areas-list"
                        value={values.area}
                        onChange={(e) => handleChange('area', e.target.value)}
                        placeholder="e.g. Oshodi, Ikeja, Lekki"
                        aria-invalid={Boolean(errors.area)}
                        aria-describedby={errors.area ? 'quote-area-error' : undefined}
                        className={`mt-2 block w-full rounded-[12px] border bg-[#f4f7fb] px-4 py-3 text-[15px] text-[#041a4b] placeholder:text-[#7c8ea8] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.area
                            ? 'border-[#b42318] focus:ring-[#b42318]/20'
                            : 'border-[#d8e2f0] focus:border-[#0e43a6] focus:ring-[#0e43a6]/15'
                        }`}
                      />
                      <datalist id="lagos-areas-list">
                        {LAGOS_AREAS.map((area) => (
                          <option key={area} value={area} />
                        ))}
                      </datalist>
                      {errors.area && (
                        <p
                          id="quote-area-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#b42318]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.area}</span>
                        </p>
                      )}
                    </div>

                    {/* Property Type Segmented Controls */}
                    <div>
                      <span
                        id="property-type-label"
                        className="block text-[13px] font-semibold text-[#041a4b]"
                      >
                        Property Type
                      </span>
                      <div
                        role="radiogroup"
                        aria-labelledby="property-type-label"
                        className="mt-2 grid grid-cols-3 gap-1.5 rounded-[12px] border border-[#d8e2f0] bg-[#f4f7fb] p-1"
                      >
                        {PROPERTY_TYPES.map((type) => {
                          const selected = values.propertyType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => handleChange('propertyType', type)}
                              className={`cursor-pointer rounded-[9px] px-3 py-2 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0e43a6] ${
                                selected
                                  ? 'bg-[#041a4b] text-white'
                                  : 'text-[#344767] hover:text-[#041a4b]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Current Power Challenge / Appliances */}
                  <div>
                    <label
                      htmlFor="quote-challenge"
                      className="block text-[13px] font-semibold text-[#041a4b]"
                    >
                      Current Power Challenge or Appliances to Run
                    </label>
                    <textarea
                      id="quote-challenge"
                      name="challenge"
                      rows={4}
                      value={values.challenge}
                      onChange={(e) => handleChange('challenge', e.target.value)}
                      placeholder="Example: 8 bulbs, 3 fans, TV, Wi-Fi, fridge, freezer, and a 1HP pumping machine. Current generator runs 7 hours daily."
                      aria-invalid={Boolean(errors.challenge)}
                      aria-describedby={errors.challenge ? 'quote-challenge-error' : undefined}
                      className={`mt-2 block w-full resize-y rounded-[12px] border bg-[#f4f7fb] px-4 py-3 text-[15px] leading-[1.55] text-[#041a4b] placeholder:text-[#7c8ea8] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.challenge
                          ? 'border-[#b42318] focus:ring-[#b42318]/20'
                          : 'border-[#d8e2f0] focus:border-[#0e43a6] focus:ring-[#0e43a6]/15'
                      }`}
                    />
                    {errors.challenge && (
                      <p
                        id="quote-challenge-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#b42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.challenge}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#041a4b] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#0e43a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e43a6] sm:w-auto"
                    >
                      <span>Request Free Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <p className="text-[13px] text-[#5c6f8e]">
                      Or call{' '}
                      <a
                        href={COMPANY.phoneHref}
                        className="font-semibold tabular-nums text-[#041a4b] underline-offset-4 hover:text-[#0e43a6] hover:underline"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
