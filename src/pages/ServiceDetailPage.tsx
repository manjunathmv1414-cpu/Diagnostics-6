import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Check,
  Calendar,
  PhoneCall,
} from 'lucide-react';
import { RouteLink, useRouter } from '../router';
import {
  SERVICES,
  CENTRE_CONTACT,
  type ServiceId,
} from '../data/diagnosticsData';
import {
  AnimatedEcgWaveform,
  ClinicalArtwork,
  ServiceIcon,
  type ClinicalVisualVariant,
} from '../components/ClinicalVisuals';

export function ServiceDetailPage({ serviceId }: { serviceId: ServiceId }) {
  const { openBooking } = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const relatedServices = SERVICES.filter((s) => service.relatedIds.includes(s.id));

  const visualMap: Record<ServiceId, ClinicalVisualVariant> = {
    'blood-labs': 'blood',
    ultrasound: 'ultrasound',
    'x-ray': 'xray',
    ecg: 'ecg',
    tmt: 'tmt',
    'health-packages': 'packages',
    'departments-consultation': 'consultation',
  };

  const heroTheme = (() => {
    switch (service.id) {
      case 'blood-labs':
        return {
          wrapper: 'bg-[#400406] text-[#E9F1F7]',
          kicker: 'text-[#E5F77D]',
          heading: 'text-white',
          body: 'text-[#E9F1F7]/85',
          secondaryBtn: 'border-[#E5F77D]/35 text-[#E5F77D] hover:bg-white/10',
          layout: 'blood-layered' as const,
        };
      case 'ultrasound':
        return {
          wrapper: 'bg-[#E9F1F7] text-[#400406]',
          kicker: 'text-[#6A3537]',
          heading: 'text-[#400406]',
          body: 'text-[#400406]/80',
          secondaryBtn: 'border-[#400406]/25 text-[#400406] hover:bg-white',
          layout: 'ultrasound-arch' as const,
        };
      case 'x-ray':
        return {
          wrapper: 'bg-[#290204] text-[#E9F1F7]',
          kicker: 'text-[#E5F77D]',
          heading: 'text-white',
          body: 'text-[#E9F1F7]/80',
          secondaryBtn: 'border-[#E9F1F7]/25 text-[#E9F1F7] hover:bg-white/10',
          layout: 'xray-grid' as const,
        };
      case 'ecg':
        return {
          wrapper: 'bg-[#400406] text-[#E9F1F7]',
          kicker: 'text-[#E5F77D]',
          heading: 'text-white',
          body: 'text-[#E9F1F7]/85',
          secondaryBtn: 'border-[#E5F77D]/30 text-[#E5F77D] hover:bg-white/10',
          layout: 'ecg-ribbon' as const,
        };
      default:
        return {
          wrapper: 'bg-[#E5F77D] text-[#400406]',
          kicker: 'text-[#400406]/75',
          heading: 'text-[#400406]',
          body: 'text-[#400406]/85',
          secondaryBtn: 'border-[#400406]/30 text-[#400406] bg-white/60 hover:bg-white',
          layout: 'tmt-cadence' as const,
        };
    }
  })();

  return (
    <main>
      {/* Service-Specific Varied Hero Composition */}
      <section className={`relative overflow-hidden py-14 sm:py-20 lg:py-24 ${heroTheme.wrapper}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-xs font-medium opacity-80 flex items-center gap-2">
            <RouteLink to="/" className="hover:underline">
              Home
            </RouteLink>
            <span aria-hidden="true">/</span>
            <span>Diagnostic Services</span>
            <span aria-hidden="true">/</span>
            <span>{service.shortName}</span>
          </div>

          {heroTheme.layout === 'ultrasound-arch' ? (
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7 space-y-4">
                  <p className={`text-xs font-semibold ${heroTheme.kicker}`}>
                    Service {service.indexLabel} · {service.name}
                  </p>
                  <h1 className={`font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] ${heroTheme.heading}`}>
                    {service.heroHeading}
                  </h1>
                </div>
                <div className="lg:col-span-5 space-y-5">
                  <p className={`text-base leading-relaxed ${heroTheme.body}`}>
                    {service.heroSummary}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openBooking(service.name)}
                      className="px-6 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
                    >
                      Book {service.shortName} Enquiry
                    </button>
                    <a
                      href="#preparation"
                      className={`px-5 py-3 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap ${heroTheme.secondaryBtn}`}
                    >
                      Preparation Guide
                    </a>
                  </div>
                </div>
              </div>
              <div className="rounded-t-[72px] rounded-b-2xl overflow-hidden border border-[#400406]/12 aspect-[21/9] min-h-[260px]">
                <ClinicalArtwork
                  variant={visualMap[service.id]}
                  caption={`Representative clinical visual · ${service.name}`}
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div
                className={`space-y-6 ${
                  heroTheme.layout === 'xray-grid' ? 'lg:col-span-5 lg:order-2' : 'lg:col-span-6'
                }`}
              >
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold">
                  <ServiceIcon id={service.id} className="w-4 h-4" />
                  <span className={heroTheme.kicker}>
                    Service {service.indexLabel} · {service.name}
                  </span>
                </div>

                <h1 className={`font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] ${heroTheme.heading}`}>
                  {service.heroHeading}
                </h1>

                <p className={`text-base sm:text-lg leading-relaxed ${heroTheme.body}`}>
                  {service.heroSummary}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openBooking(service.name)}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                      heroTheme.layout === 'tmt-cadence'
                        ? 'bg-[#400406] text-[#E5F77D] hover:bg-[#290204]'
                        : 'bg-[#BDBF09] text-[#400406] hover:bg-[#E5F77D]'
                    }`}
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Book {service.shortName} Appointment</span>
                  </button>
                  <a
                    href={CENTRE_CONTACT.phoneHref}
                    className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap ${heroTheme.secondaryBtn}`}
                  >
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    <span>Call Reception</span>
                  </a>
                </div>
              </div>

              <div
                className={`relative ${
                  heroTheme.layout === 'xray-grid' ? 'lg:col-span-7 lg:order-1' : 'lg:col-span-6'
                }`}
              >
                <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
                  <ClinicalArtwork
                    variant={visualMap[service.id]}
                    caption={`Representative clinical visual · ${service.name}`}
                    roundedClass="rounded-none"
                    className="w-full h-full"
                  />
                </div>
                {heroTheme.layout === 'blood-layered' && (
                  <div className="hidden sm:block absolute -bottom-6 -left-6 w-36 h-36 rounded-2xl overflow-hidden border-4 border-[#400406] shadow-xl">
                    <ClinicalArtwork
                      variant="blood-tubes"
                      showCaption={false}
                      roundedClass="rounded-none"
                      className="w-full h-full min-h-0"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {heroTheme.layout === 'ecg-ribbon' && (
            <div className="mt-12 pt-6 border-t border-[#E5F77D]/15">
              <AnimatedEcgWaveform className="w-full h-12" color="#E5F77D" />
            </div>
          )}
        </div>
      </section>

      {/* Procedure Overview & Walkthrough */}
      <section className="py-16 lg:py-24 bg-[#F6FAFC] border-b border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#BA8C74]">Procedure Overview</p>
              <h2 className="text-3xl font-bold tracking-tight text-[#400406]">
                What Happens During Your {service.shortName} Visit
              </h2>
              <p className="text-base leading-relaxed text-[#400406]/80">
                {service.procedureOverview}
              </p>
              <div className="mt-4 rounded-xl bg-[#E9F1F7] p-5 border border-[#400406]/10 text-sm text-[#400406]/85">
                <p className="font-semibold text-[#400406]">Scheduling Note</p>
                <p className="mt-1">{service.appointmentInfo}</p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {service.procedureSteps.map((step, idx) => (
                <div
                  key={step.title}
                  className="rounded-2xl bg-white border border-[#400406]/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-[#BA8C74] tabular-nums">
                      Step 0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#400406]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#400406]/80">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Available Categories + Patient Preparation */}
      <section id="preparation" className="py-16 lg:py-24 bg-white border-b border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#BA8C74]">Available Categories</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#400406]">
                Tests & Examinations Offered
              </h2>
              <p className="mt-2 text-sm text-[#6A3537]">
                Enquire with your clinician’s referral or selected health goal so our coordinators
                can confirm the exact test availability.
              </p>
            </div>
            <div className="divide-y divide-[#400406]/12 border-y border-[#400406]/12">
              {service.availableCategories.map((cat, idx) => (
                <div key={cat.title} className="py-4 flex items-start gap-4">
                  <span className="text-xs font-bold text-[#BA8C74] tabular-nums pt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#400406]">{cat.title}</h3>
                    <p className="mt-1 text-sm text-[#400406]/75 leading-relaxed">{cat.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#E9F1F7] border border-[#400406]/12 p-6 sm:p-8 space-y-5">
              <p className="text-xs font-semibold text-[#6A3537]">Patient Preparation Guidance</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#400406]">
                How to Prepare Before Arrival
              </h2>
              <ul className="space-y-3.5">
                {service.preparationNotes.map((note) => (
                  <li key={note} className="flex items-start gap-3 text-sm text-[#400406]/85 leading-relaxed">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E5F77D] text-[#400406] inline-flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-[#400406]/10 text-xs text-[#6A3537]">
                Preparation instructions can vary by individual prescription. Our appointment desk
                confirms centre-approved preparation guidelines when scheduling your visit.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBooking(service.name)}
                  className="px-5 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
                >
                  Confirm Preparation & Book
                </button>
                <RouteLink
                  to="/test-preparation"
                  className="px-4 py-2.5 text-sm font-semibold text-[#400406] hover:underline whitespace-nowrap"
                >
                  All Preparation Guides
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="py-16 lg:py-24 bg-[#F6FAFC] border-b border-[#400406]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#BA8C74]">{service.shortName} FAQs</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#400406]">
            Common Questions About {service.shortName}
          </h2>
          <div className="mt-8 divide-y divide-[#400406]/12 border-y border-[#400406]/12">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 py-1 text-left"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#400406]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#400406] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#400406]/80">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services + Conversion Banner */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#BA8C74]">Continue Exploring</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#400406]">
                Related Diagnostic Services
              </h2>
            </div>
            <RouteLink to="/contact" className="text-sm font-bold text-[#400406] hover:underline">
              Contact Our Desk
            </RouteLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <RouteLink
                key={rel.id}
                to={rel.route}
                className="group rounded-2xl bg-[#F6FAFC] border border-[#400406]/10 p-6 hover:bg-[#E9F1F7] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[#400406]">
                    <ServiceIcon id={rel.id} className="w-5 h-5" />
                    <span className="text-xs font-semibold text-[#BA8C74] tabular-nums">
                      {rel.indexLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#400406]">{rel.shortName}</h3>
                  <p className="mt-2 text-sm text-[#400406]/75 leading-relaxed">
                    {rel.shortDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#400406] group-hover:underline">
                  Explore Service
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </RouteLink>
            ))}
          </div>

          {/* Closing Service CTA */}
          <div className="mt-14 rounded-2xl bg-[#400406] text-[#E9F1F7] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#E5F77D]">Ready to Schedule?</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                Plan Your {service.shortName} Appointment With Our Team
              </h2>
              <p className="mt-2 text-sm text-[#E9F1F7]/80">
                Submit an enquiry to confirm available slots and centre-approved preparation steps.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBooking(service.name)}
              className="px-6 py-3.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#E5F77D] transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              Book an Appointment
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
