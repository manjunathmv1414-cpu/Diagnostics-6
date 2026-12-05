import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowDown,
  ChevronDown,
  Check,
  Minus,
  PhoneCall,
  Calendar,
  MessageSquarePlus,
} from 'lucide-react';
import { RouteLink, useRouter } from '../router';
import {
  SERVICES,
  DIAGNOSTIC_JOURNEY_STAGES,
  HEALTH_PACKAGES,
  DEPARTMENTS,
  FACILITY_SPACES,
  WHY_CHOOSE_PILLARS,
  PATIENT_INFO_CATEGORIES,
  GENERAL_FAQS,
  CENTRE_CONTACT,
  type ServiceId,
} from '../data/diagnosticsData';
import {
  AnimatedEcgWaveform,
  ClinicalArtwork,
  JourneyIcon,
  ServiceIcon,
  type ClinicalVisualVariant,
} from '../components/ClinicalVisuals';

export function HomePage({ onOpenFeedback }: { onOpenFeedback: () => void }) {
  const { openBooking } = useRouter();

  // Section 2: Interactive Service Discovery
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>('blood-labs');
  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  // Section 3: Diagnostic Journey stage highlight
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);

  // Section 6: Health Packages selection + Compare toggle
  const [selectedPkgId, setSelectedPkgId] = useState<string>(HEALTH_PACKAGES[1].id);
  const [showCompare, setShowCompare] = useState<boolean>(false);
  const activePkg = HEALTH_PACKAGES.find((p) => p.id === selectedPkgId) || HEALTH_PACKAGES[0];

  // Section 7: Departments directory selection
  const [selectedDeptId, setSelectedDeptId] = useState<string>(DEPARTMENTS[0].id);
  const activeDept = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];

  // Section 8: Facility gallery navigation
  const [activeSpaceIdx, setActiveSpaceIdx] = useState<number>(0);
  const activeSpace = FACILITY_SPACES[activeSpaceIdx];

  // Section 10: Patient Information expandable panels
  const [openInfoId, setOpenInfoId] = useState<string>(PATIENT_INFO_CATEGORIES[0].id);

  // Section 12: FAQ accordion
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const serviceVisualMap: Record<ServiceId, ClinicalVisualVariant> = {
    'blood-labs': 'blood',
    ultrasound: 'ultrasound',
    'x-ray': 'xray',
    ecg: 'ecg',
    tmt: 'tmt',
    'health-packages': 'packages',
    'departments-consultation': 'consultation',
  };

  return (
    <main>
      {/* ===================================================================
          SECTION 1: IMMERSIVE DIAGNOSTIC HERO (Asymmetric Editorial Layout)
          =================================================================== */}
      <section className="relative overflow-hidden bg-[#E9F1F7] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-[#400406]/10">
        {/* Subtle top-right fresh lime architectural quadrant */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[44vw] max-w-[620px] h-[520px] rounded-bl-[140px] bg-[#E5F77D]/45"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#6A3537]">
                Precision Diagnostics · Patient-First Care
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.95rem)] font-bold leading-[1.06] tracking-tight text-[#400406]">
                Better Insights.{' '}
                <span className="font-editorial font-normal italic text-[#400406]">
                  More Confident
                </span>{' '}
                Healthcare Decisions.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#400406]/80 max-w-xl">
                Clarity begins with better diagnostics. At Kora Diagnostics, blood laboratory
                testing, ultrasound, digital X-ray, ECG, TMT, preventive health checks, and doctor
                consultations come together in one calm, thoughtfully organised centre.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#discover-services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#400406]/25 bg-white/75 text-[#400406] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  Explore Our Services
                </a>
              </div>

              {/* Clean unboxed trust indicators */}
              <div className="pt-6 border-t border-[#400406]/12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-[#400406]">Integrated Core Services</p>
                  <p className="mt-0.5 text-xs text-[#6A3537]">
                    Blood labs, imaging, cardiac testing & consultations
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#400406]">Guided Preparation</p>
                  <p className="mt-0.5 text-xs text-[#6A3537]">
                    Clear pre-test instructions confirmed before arrival
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#400406]">Patient-Centred Pace</p>
                  <p className="mt-0.5 text-xs text-[#6A3537]">
                    Organised check-in and calm clinical environments
                  </p>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Layered Visual Composition */}
            <div className="lg:col-span-6 relative">
              {/* Oversized curved architectural frame */}
              <div className="relative rounded-tl-[88px] rounded-tr-2xl rounded-br-[88px] rounded-bl-2xl overflow-hidden border border-[#400406]/12 bg-white shadow-sm aspect-[4/3]">
                <ClinicalArtwork
                  variant="hero"
                  caption="Representative clinical visual · Modern diagnostic review suite"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>

              {/* Overlapping circular consultation artwork */}
              <div className="hidden sm:block absolute -bottom-8 -left-8 w-44 h-44 rounded-full overflow-hidden border-[6px] border-[#E9F1F7] shadow-lg bg-[#400406]">
                <ClinicalArtwork
                  variant="consultation"
                  showCaption={false}
                  roundedClass="rounded-full"
                  className="w-full h-full min-h-0"
                />
              </div>

              {/* Subtle animated ECG waveform ribbon anchored beneath */}
              <div className="mt-5 sm:ml-40 rounded-xl bg-[#400406] px-5 py-3.5 text-[#E9F1F7] flex items-center gap-4">
                <div className="min-w-0 shrink-0">
                  <p className="text-xs font-medium text-[#E5F77D]">Diagnostic Clarity</p>
                  <p className="text-xs text-[#E9F1F7]/75">Lab · Imaging · Cardiac</p>
                </div>
                <div className="flex-1 min-w-0">
                  <AnimatedEcgWaveform className="w-full h-10" color="#E5F77D" />
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Scroll Indicator */}
          <div className="mt-12 lg:mt-16 flex items-center justify-between text-xs text-[#6A3537]">
            <a
              href="#discover-services"
              className="inline-flex items-center gap-2 font-medium hover:text-[#400406] transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Scroll to discover diagnostic services</span>
            </a>
            <a
              href={CENTRE_CONTACT.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-[#400406] tabular-nums hover:underline"
            >
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CENTRE_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: DIAGNOSTIC SERVICES – INTERACTIVE DISCOVERY EXPERIENCE
          =================================================================== */}
      <section id="discover-services" className="py-20 lg:py-28 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#BA8C74]">01 · Diagnostic Services</p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#400406] leading-tight">
              Diagnostics for Every Important Health Check
            </h2>
            <p className="mt-3 text-base text-[#400406]/75 leading-relaxed">
              Select a diagnostic service to inspect how each examination is conducted, what
              categories are available, and how to prepare for your visit.
            </p>
          </div>

          {/* Mobile Horizontal Selector Tabs */}
          <div
            role="tablist"
            aria-label="Diagnostic services selector"
            className="mt-8 flex lg:hidden gap-2 overflow-x-auto pb-2 -mx-4 px-4"
          >
            {SERVICES.map((svc) => {
              const isActive = svc.id === activeService.id;
              return (
                <button
                  key={svc.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#400406] text-[#E5F77D]'
                      : 'bg-[#E9F1F7] text-[#400406] hover:bg-[#DCE8F2]'
                  }`}
                >
                  <ServiceIcon id={svc.id} className="w-4 h-4" />
                  <span>{svc.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Split-Screen Editorial Discovery Layout */}
          <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Vertical Editorial Navigation */}
            <div className="hidden lg:flex lg:col-span-5 flex-col divide-y divide-[#400406]/10 border-y border-[#400406]/12">
              {SERVICES.map((svc) => {
                const isActive = svc.id === activeService.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveServiceId(svc.id)}
                    className={`group w-full text-left px-5 py-4 transition-colors duration-150 ${
                      isActive ? 'bg-[#400406] text-[#E9F1F7]' : 'bg-transparent hover:bg-[#E9F1F7]/80 text-[#400406]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isActive ? 'text-[#E5F77D]' : 'text-[#BA8C74]'
                          }`}
                        >
                          {svc.indexLabel}
                        </span>
                        <span className={isActive ? 'text-[#BDBF09]' : 'text-[#400406]/80'}>
                          <ServiceIcon id={svc.id} className="w-5 h-5" />
                        </span>
                        <span className="font-display text-base font-bold truncate">
                          {svc.shortName}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                          isActive
                            ? 'text-[#E5F77D] translate-x-0.5'
                            : 'text-[#400406]/35 group-hover:translate-x-0.5'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    {isActive && (
                      <p className="mt-2.5 pl-9 text-sm leading-relaxed text-[#E9F1F7]/85">
                        {svc.shortDescription}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Service-Specific Visual Showcase + Supporting Panel */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#E9F1F7] border border-[#400406]/10 p-5 sm:p-8">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-[#400406]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#6A3537] tabular-nums">
                      Service {activeService.indexLabel} · {activeService.name}
                    </p>
                    <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#400406]">
                      {activeService.heroHeading}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  <div className="md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[280px]">
                    <ClinicalArtwork
                      variant={serviceVisualMap[activeService.id]}
                      caption={`Representative clinical visual · ${activeService.name}`}
                      className="w-full h-full min-h-[240px]"
                    />
                  </div>
                  <div className="md:col-span-5 flex flex-col justify-between bg-white rounded-xl p-5 border border-[#400406]/10">
                    <div>
                      <p className="text-xs font-semibold text-[#BA8C74]">Key Areas Covered</p>
                      <ul className="mt-3 space-y-2.5">
                        {activeService.availableCategories.slice(0, 4).map((cat) => (
                          <li key={cat.title} className="text-sm text-[#400406] leading-snug">
                            <span className="font-semibold block">{cat.title}</span>
                            <span className="text-xs text-[#6A3537]">{cat.note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 pt-4 border-t border-[#400406]/10 text-xs text-[#6A3537]">
                      {activeService.appointmentInfo}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#400406]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#400406]/80 max-w-md lg:hidden">
                  {activeService.shortDescription}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <RouteLink
                    to={activeService.route}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold hover:bg-[#290204] transition-colors whitespace-nowrap"
                  >
                    <span>Explore {activeService.shortName}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </RouteLink>
                  <button
                    type="button"
                    onClick={() => openBooking(activeService.name)}
                    className="px-5 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 3: THE DIAGNOSTIC JOURNEY – FROM APPOINTMENT TO RESULTS
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#BA8C74]">02 · Patient Pathway</p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#400406]">
                Your Diagnostic Journey,{' '}
                <span className="font-editorial font-normal italic">Made Simpler</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#400406]/75 leading-relaxed">
                Every visit follows five calm, predictable stages—from choosing your service to
                receiving your verified diagnostic report, with clear guidance at each transition.
              </p>
            </div>
          </div>

          {/* Connected Curved Pathway Storytelling */}
          <div className="mt-14 relative">
            {/* Desktop connecting dashed curve */}
            <svg
              viewBox="0 0 1200 90"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block w-full h-16 mb-[-36px] pointer-events-none"
            >
              <path
                d="M70 48 Q240 8 410 48 T790 48 T1130 48"
                stroke="#BA8C74"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {DIAGNOSTIC_JOURNEY_STAGES.map((stage, idx) => {
                const selected = idx === activeJourneyIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveJourneyIdx(idx)}
                    className={`text-left rounded-2xl p-6 transition-all duration-200 border ${
                      selected
                        ? 'bg-[#E5F77D]/55 border-[#400406]/25 -translate-y-0.5'
                        : 'bg-[#F6FAFC] border-[#400406]/10 hover:bg-[#E9F1F7]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#400406] text-[#E5F77D]">
                        <JourneyIcon index={idx} className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-bold text-[#6A3537] tabular-nums">
                        Stage {stage.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#400406] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#400406]/80">
                      {stage.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Patient Interaction Editorial Banner Below Pathway */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#E9F1F7] p-6 sm:p-8 border border-[#400406]/10">
            <div className="lg:col-span-5 aspect-[16/10]">
              <ClinicalArtwork
                variant="consultation"
                caption="Representative clinical visual · Attentive guidance from arrival to report"
                className="w-full h-full min-h-[210px]"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#6A3537]">
                Highlighted Stage · {DIAGNOSTIC_JOURNEY_STAGES[activeJourneyIdx].step}
              </p>
              <h3 className="text-2xl font-bold text-[#400406]">
                {DIAGNOSTIC_JOURNEY_STAGES[activeJourneyIdx].title}
              </h3>
              <p className="text-sm sm:text-base text-[#400406]/80 leading-relaxed">
                {DIAGNOSTIC_JOURNEY_STAGES[activeJourneyIdx].description} Report handover guidance
                is confirmed directly at registration based on your specific diagnostic tests.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="px-5 py-2.5 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold hover:bg-[#290204] transition-colors whitespace-nowrap"
                >
                  Plan Your Visit
                </button>
                <RouteLink
                  to="/test-preparation"
                  className="px-4 py-2.5 text-sm font-semibold text-[#400406] hover:underline whitespace-nowrap"
                >
                  Read Test Preparation Guide
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 4: BLOOD LABORATORY – PRECISION IN EVERY SAMPLE (Deep Burgundy)
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#400406] text-[#E9F1F7] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-wide text-[#E5F77D]">
                03 · Blood Laboratory Services
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.06]">
                Every Sample{' '}
                <span className="font-editorial font-normal italic text-[#E5F77D]">Matters.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#E9F1F7]/85">
                Accurate laboratory reporting starts well before analysis—with calm patient
                preparation, sterile single-use collection, immediate bedside barcoding, and
                disciplined sample tracking at every bench.
              </p>
              <p className="text-sm leading-relaxed text-[#E9F1F7]/75">
                Whether your clinician has prescribed a routine blood profile or a multi-system
                biochemistry panel, our team communicates fasting and specimen instructions clearly
                before you arrive.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <RouteLink
                  to="/services/blood-labs"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#E5F77D] transition-colors whitespace-nowrap"
                >
                  <span>Explore Blood Lab Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
                <button
                  type="button"
                  onClick={() => openBooking('Blood Laboratory Services')}
                  className="px-5 py-3.5 rounded-lg border border-[#E9F1F7]/25 text-sm font-semibold text-[#E9F1F7] hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Book Blood Test
                </button>
              </div>
            </div>

            {/* Right Layered Laboratory Composition */}
            <div className="lg:col-span-7 relative">
              <div className="rounded-2xl overflow-hidden border border-[#E5F77D]/20 aspect-[4/3]">
                <ClinicalArtwork
                  variant="blood"
                  caption="Representative clinical visual · Precision blood laboratory workflow"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
              {/* Layered Close-Up Specimen Tubes Inset */}
              <div className="hidden sm:block absolute -bottom-8 -right-4 w-44 h-44 rounded-2xl overflow-hidden border-4 border-[#400406] shadow-2xl">
                <ClinicalArtwork
                  variant="blood-tubes"
                  showCaption={false}
                  roundedClass="rounded-none"
                  className="w-full h-full min-h-0"
                />
              </div>
            </div>
          </div>

          {/* Horizontal Strip of Offered General Laboratory Categories */}
          <div className="mt-16 pt-10 border-t border-[#E9F1F7]/15">
            <p className="text-xs font-semibold text-[#E5F77D] mb-5">
              Core Laboratory Testing Categories Available on Enquiry
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {SERVICES[0].availableCategories.map((cat, idx) => (
                <div key={cat.title} className="space-y-1.5">
                  <p className="text-xs text-[#BA8C74] tabular-nums">0{idx + 1}</p>
                  <h3 className="text-sm font-bold text-white">{cat.title}</h3>
                  <p className="text-xs leading-relaxed text-[#E9F1F7]/75">{cat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 5: IMAGING & CARDIAC DIAGNOSTICS – ASYMMETRIC VISUAL STORYTELLING
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#BA8C74]">04 · Imaging & Cardiac Suite</p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#400406]">
                Imaging & Heart Diagnostics, Composed for Clarity
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#400406]/75 max-w-md leading-relaxed">
              Four specialised non-invasive modalities—Ultrasound, X-Ray, ECG, and TMT—supported by
              calm examination rooms and structured clinical reporting.
            </p>
          </div>

          {/* Editorial 4-Zone Asymmetric Mosaic (4 distinctly sized & styled areas) */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* 1. Large Feature: Ultrasound (7 cols) */}
            <article className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#E9F1F7] border border-[#400406]/10 overflow-hidden">
              <div className="aspect-[16/10]">
                <ClinicalArtwork
                  variant="ultrasound"
                  caption="Representative clinical visual · Non-invasive ultrasound imaging"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <div className="max-w-lg">
                  <p className="text-xs font-semibold text-[#6A3537]">Sound-Wave Imaging · 01</p>
                  <h3 className="mt-1 text-2xl font-bold text-[#400406]">Ultrasound</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#400406]/80">
                    Abdominal, pelvic, thyroid, soft tissue, and clinician-referred Doppler studies
                    performed without radiation exposure in private, quiet rooms.
                  </p>
                </div>
                <RouteLink
                  to="/services/ultrasound"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#400406] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Explore Ultrasound</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
              </div>
            </article>

            {/* 2. Tall Vertical Offset: Digital X-Ray (5 cols) */}
            <article className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#290204] text-[#E9F1F7] overflow-hidden">
              <div className="aspect-[4/3] lg:aspect-[5/4]">
                <ClinicalArtwork
                  variant="xray"
                  caption="Representative radiographic visual · Thoracic & skeletal alignment"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3">
                <p className="text-xs font-semibold text-[#E5F77D]">Digital Radiography · 02</p>
                <h3 className="text-2xl font-bold text-white">X-Ray Imaging</h3>
                <p className="text-sm leading-relaxed text-[#E9F1F7]/80">
                  Chest, spine, and musculoskeletal digital radiography with attentive positioning
                  guidance and clear safety screening.
                </p>
                <RouteLink
                  to="/services/x-ray"
                  className="pt-2 inline-flex items-center gap-2 text-sm font-bold text-[#E5F77D] hover:underline whitespace-nowrap"
                >
                  <span>Explore X-Ray</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
              </div>
            </article>

            {/* 3. Wide Horizontal Card: ECG (5 cols) */}
            <article className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-white border border-[#400406]/12 overflow-hidden">
              <div className="aspect-[16/10]">
                <ClinicalArtwork
                  variant="ecg"
                  caption="Representative cardiac visual · 12-lead resting ECG waveform"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-3">
                <p className="text-xs font-semibold text-[#BA8C74]">Resting Cardiac Rhythm · 03</p>
                <h3 className="text-2xl font-bold text-[#400406]">ECG</h3>
                <p className="text-sm leading-relaxed text-[#400406]/80">
                  Painless, resting 12-lead electrocardiogram monitoring that records your heart’s
                  electrical pattern for routine baselines or clinical review.
                </p>
                <RouteLink
                  to="/services/ecg"
                  className="pt-1 inline-flex items-center gap-2 text-sm font-bold text-[#400406] hover:underline whitespace-nowrap"
                >
                  <span>Explore ECG</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
              </div>
            </article>

            {/* 4. Dynamic Wide Feature: TMT (7 cols) */}
            <article className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 rounded-2xl bg-[#E5F77D]/45 border border-[#400406]/12 overflow-hidden">
              <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#400406]/75">
                    Cardiac Stress Evaluation · 04
                  </p>
                  <h3 className="text-2xl font-bold text-[#400406]">
                    Treadmill Test (TMT)
                  </h3>
                  <p className="text-sm leading-relaxed text-[#400406]/85">
                    Supervised graded treadmill testing with continuous ECG and blood pressure
                    monitoring to observe cardiac response during physical activity.
                  </p>
                </div>
                <div className="pt-6 flex flex-wrap items-center gap-4">
                  <RouteLink
                    to="/services/tmt"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold hover:bg-[#290204] transition-colors whitespace-nowrap"
                  >
                    <span>Explore TMT</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </RouteLink>
                </div>
              </div>
              <div className="sm:col-span-6 min-h-[240px]">
                <ClinicalArtwork
                  variant="tmt"
                  caption="Representative cardiac visual · Graded exercise cadence stages"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 6: HEALTH PACKAGES – FRESH LIME EDITORIAL DISCOVERY
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#E5F77D] text-[#400406]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#400406]/75">05 · Preventive Health Packages</p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#400406]">
                Take a More Proactive Approach to Health Checks
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowCompare((v) => !v)}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                  showCompare
                    ? 'bg-[#400406] text-[#E5F77D]'
                    : 'bg-white/85 text-[#400406] border border-[#400406]/20 hover:bg-white'
                }`}
              >
                {showCompare ? 'Hide Package Comparison' : 'Compare Available Packages'}
              </button>
              <RouteLink
                to="/health-packages"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold hover:bg-[#290204] transition-colors whitespace-nowrap"
              >
                <span>Explore All Packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </RouteLink>
            </div>
          </div>

          {/* Editorial Central Spotlight + Supporting Package Selectors */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Supporting Package Selector List */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {HEALTH_PACKAGES.map((pkg, idx) => {
                const isSelected = pkg.id === activePkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`text-left rounded-xl p-5 transition-colors border ${
                      isSelected
                        ? 'bg-[#400406] text-[#E9F1F7] border-[#400406]'
                        : 'bg-[#F3FBC4] text-[#400406] border-[#400406]/15 hover:bg-white'
                    }`}
                  >
                    <p
                      className={`text-xs font-medium ${
                        isSelected ? 'text-[#E5F77D]' : 'text-[#6A3537]'
                      }`}
                    >
                      0{idx + 1} · {pkg.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold leading-snug">{pkg.name}</h3>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isSelected ? 'text-[#E9F1F7]/80' : 'text-[#400406]/75'
                      }`}
                    >
                      {pkg.enquiryNote}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Central Visual + Package Details Panel */}
            <div className="lg:col-span-8 rounded-2xl bg-white border border-[#400406]/12 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-7 items-stretch">
              <div className="md:col-span-5 min-h-[240px]">
                <ClinicalArtwork
                  variant="packages"
                  caption="Coordinated diagnostic pathway · Multi-modality care"
                  className="w-full h-full"
                />
              </div>
              <div className="md:col-span-7 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs font-semibold text-[#BA8C74]">{activePkg.category}</p>
                  <h3 className="mt-1 text-2xl sm:text-3xl font-bold text-[#400406]">
                    {activePkg.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#400406]/80">
                    {activePkg.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#400406]/10">
                    <p className="text-xs font-semibold text-[#6A3537]">
                      Diagnostic Domains Included
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {activePkg.includedDomains.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#400406]">
                          <Check className="w-4 h-4 text-[#400406] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 rounded-xl bg-[#E9F1F7] p-4 text-xs text-[#400406]/85 space-y-1">
                    <p>
                      <span className="font-semibold text-[#400406]">Suitable for:</span>{' '}
                      {activePkg.suitableFor}
                    </p>
                    <p>
                      <span className="font-semibold text-[#400406]">Preparation:</span>{' '}
                      {activePkg.preparationSummary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openBooking(`Health Packages — ${activePkg.name}`)}
                    className="px-5 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
                  >
                    Enquire Now
                  </button>
                  <RouteLink
                    to="/health-packages"
                    className="px-4 py-3 text-sm font-semibold text-[#400406] hover:underline whitespace-nowrap"
                  >
                    View Package Details
                  </RouteLink>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Comparison Matrix */}
          {showCompare && (
            <div className="mt-8 rounded-2xl bg-white border border-[#400406]/15 p-5 sm:p-7 overflow-x-auto">
              <div className="flex items-center justify-between gap-4 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#400406]">
                    Compare Diagnostic Coverage Across Available Packages
                  </h3>
                  <p className="text-xs text-[#6A3537]">
                    Exact individual test panels and current fee schedules are shared directly upon
                    enquiry.
                  </p>
                </div>
              </div>
              <table className="w-full min-w-[640px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#400406]/15 text-xs font-semibold text-[#6A3537]">
                    <th className="py-3 pr-4">Package</th>
                    <th className="py-3 px-3 text-center">Blood Labs</th>
                    <th className="py-3 px-3 text-center">Ultrasound</th>
                    <th className="py-3 px-3 text-center">X-Ray</th>
                    <th className="py-3 px-3 text-center">ECG</th>
                    <th className="py-3 px-3 text-center">TMT</th>
                    <th className="py-3 px-3 text-center">Consult Option</th>
                    <th className="py-3 pl-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#400406]/10">
                  {HEALTH_PACKAGES.map((pkg) => (
                    <tr key={pkg.id} className="hover:bg-[#F6FAFC]">
                      <td className="py-3.5 pr-4 font-semibold text-[#400406]">{pkg.name}</td>
                      {(
                        ['bloodLabs', 'ultrasound', 'xray', 'ecg', 'tmt', 'consultation'] as const
                      ).map((key) => (
                        <td key={key} className="py-3.5 px-3 text-center">
                          {pkg.modalities[key] ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#E5F77D] text-[#400406]">
                              <Check className="w-3.5 h-3.5" aria-label="Included" />
                            </span>
                          ) : (
                            <Minus
                              className="w-4 h-4 mx-auto text-[#400406]/25"
                              aria-label="Not included"
                            />
                          )}
                        </td>
                      ))}
                      <td className="py-3.5 pl-4 text-right">
                        <button
                          type="button"
                          onClick={() => openBooking(`Health Packages — ${pkg.name}`)}
                          className="text-xs font-bold text-[#400406] underline underline-offset-4 hover:text-[#6A3537] whitespace-nowrap"
                        >
                          Enquire
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================
          SECTION 7: DEPARTMENTS & DOCTOR CONSULTATION (Editorial Directory)
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Directory */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#BA8C74]">
                06 · Departments & Doctor Consultation
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#400406]">
                Clinical Departments Connected to Your Testing
              </h2>
              <p className="mt-3 text-base text-[#400406]/75 leading-relaxed max-w-2xl">
                Explore our diagnostic and consultation departments. Verified doctor profiles,
                qualifications, and current consultation schedules are shared directly by our desk
                upon enquiry.
              </p>

              <div className="mt-8 divide-y divide-[#400406]/12 border-y border-[#400406]/12">
                {DEPARTMENTS.map((dept) => {
                  const active = dept.id === activeDept.id;
                  return (
                    <div key={dept.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedDeptId(dept.id)}
                        className="w-full flex items-center justify-between gap-4 text-left py-1 group"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="text-xs font-semibold text-[#BA8C74] tabular-nums">
                            {dept.index}
                          </span>
                          <span
                            className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                              active ? 'text-[#400406]' : 'text-[#400406]/70 group-hover:text-[#400406]'
                            }`}
                          >
                            {dept.name}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-[#400406]/60 shrink-0 transition-transform ${
                            active ? 'rotate-180 text-[#400406]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {active && (
                        <div className="mt-4 pl-8 sm:pl-9 space-y-4">
                          <p className="text-sm leading-relaxed text-[#400406]/80">
                            {dept.summary}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                            <div>
                              <p className="text-xs font-semibold text-[#6A3537]">
                                Consultation Services
                              </p>
                              <ul className="mt-2 space-y-1.5 text-sm text-[#400406]/85">
                                {dept.consultationServices.map((c) => (
                                  <li key={c}>· {c}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#6A3537]">
                                Connected Diagnostics
                              </p>
                              <p className="mt-2 text-sm text-[#400406]/85">
                                {dept.linkedDiagnostics.join(' · ')}
                              </p>
                              <p className="mt-3 text-xs text-[#6A3537]">{dept.scheduleNote}</p>
                            </div>
                          </div>
                          <div className="pt-2 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => openBooking(`Doctor Consultation — ${dept.name}`)}
                              className="px-4 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-xs font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
                            >
                              Enquire for Consultation
                            </button>
                            <RouteLink
                              to="/doctor-consultation"
                              className="text-xs font-semibold text-[#400406] hover:underline"
                            >
                              Consultation Overview
                            </RouteLink>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Asymmetric Consultation Visual Panel */}
            <div className="lg:col-span-5 lg:mt-8 space-y-5">
              <div className="rounded-tl-[72px] rounded-tr-2xl rounded-b-2xl overflow-hidden border border-[#400406]/12 aspect-[4/4]">
                <ClinicalArtwork
                  variant="consultation"
                  caption="Representative clinical visual · Unhurried doctor consultation space"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
              <div className="rounded-2xl bg-[#E9F1F7] p-6 border border-[#400406]/10">
                <p className="text-xs font-semibold text-[#6A3537]">Verified Clinical Roster</p>
                <p className="mt-2 text-sm leading-relaxed text-[#400406]/85">
                  To ensure you receive accurate specialist schedules and qualifications, current
                  consulting physician availability is shared directly by our appointment desk when
                  you enquire.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <RouteLink
                    to="/departments"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#400406] hover:underline"
                  >
                    <span>View All Departments</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </RouteLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 8: INSIDE OUR DIAGNOSTICS CENTRE – EDITORIAL FACILITY SHOWCASE
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#BA8C74]">07 · Clinical Environment</p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#400406]">
                Designed Around Better Patient Experiences
              </h2>
            </div>
            <p className="text-xs text-[#6A3537] max-w-sm leading-relaxed">
              Visual previews below are representative illustrations of our clinical space concepts
              and patient-flow architecture.
            </p>
          </div>

          {/* Clean Interactive Space Selector */}
          <div className="mt-8 flex flex-wrap gap-2">
            {FACILITY_SPACES.map((space, idx) => (
              <button
                key={space.id}
                type="button"
                onClick={() => setActiveSpaceIdx(idx)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  idx === activeSpaceIdx
                    ? 'bg-[#400406] text-[#E5F77D]'
                    : 'bg-[#E9F1F7] text-[#400406] hover:bg-[#DCE8F2]'
                }`}
              >
                {space.title}
              </button>
            ))}
          </div>

          {/* Editorial Gallery Composition: 1 Large Landscape + 2 Supporting + Full-Width Banner */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl overflow-hidden border border-[#400406]/12 bg-[#E9F1F7]">
              <div className="aspect-[16/10]">
                <ClinicalArtwork
                  variant={activeSpace.visualKey}
                  caption={activeSpace.caption}
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#6A3537]">{activeSpace.category}</p>
                  <h3 className="mt-1 text-xl font-bold text-[#400406]">{activeSpace.title}</h3>
                  <p className="mt-1 text-sm text-[#400406]/80 max-w-xl">
                    {activeSpace.description}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#6A3537] tabular-nums shrink-0">
                  0{activeSpaceIdx + 1} / 0{FACILITY_SPACES.length}
                </span>
              </div>
            </div>

            {/* Two Supporting Frames */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {FACILITY_SPACES.filter((_, i) => i !== activeSpaceIdx)
                .slice(0, 2)
                .map((item) => {
                  const targetIdx = FACILITY_SPACES.findIndex((s) => s.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSpaceIdx(targetIdx)}
                      className="group text-left rounded-2xl overflow-hidden border border-[#400406]/10 bg-[#F6FAFC] hover:border-[#400406]/30 transition-colors flex flex-col"
                    >
                      <div className="aspect-[16/10] w-full">
                        <ClinicalArtwork
                          variant={item.visualKey}
                          showCaption={false}
                          roundedClass="rounded-none"
                          className="w-full h-full min-h-[160px]"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-[#BA8C74]">{item.category}</p>
                        <p className="mt-0.5 text-sm font-bold text-[#400406] group-hover:underline">
                          {item.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
            </div>

            {/* Full-Width Panoramic Facility Showcase */}
            <div className="lg:col-span-12 rounded-2xl overflow-hidden border border-[#400406]/10 aspect-[21/8] min-h-[220px]">
              <ClinicalArtwork
                variant="facility"
                caption="Representative architectural concept · Calm reception desk, sunlit waiting lounge, and clear wayfinding"
                roundedClass="rounded-none"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 9: WHY CHOOSE OUR DIAGNOSTICS CENTRE? (Asymmetric Ice Blue)
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#E9F1F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Central / Left Brand Statement */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <p className="text-xs font-semibold text-[#6A3537]">08 · Why Kora Diagnostics</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-tight text-[#400406] leading-[1.08]">
                Built for Clarity,{' '}
                <span className="font-editorial font-normal italic">Not Clinical Hurry.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#400406]/80">
                We focus on the fundamentals patients notice most: organised appointment planning,
                respectful clinical teams, clean diagnostic environments, and plain-language
                guidance before and after every test.
              </p>
              <div className="pt-2">
                <RouteLink
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
                >
                  <span>About Our Centre</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
              </div>
            </div>

            {/* Asymmetric Offset Editorial Strengths (No generic 6-card grid) */}
            <div className="lg:col-span-7 space-y-5">
              {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  className={`rounded-2xl p-6 sm:p-7 border border-[#400406]/10 ${
                    idx % 2 === 0 ? 'bg-white lg:mr-10' : 'bg-[#F6FAFC] lg:ml-10'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span className="font-display text-xl font-extrabold text-[#BDBF09] bg-[#400406] w-11 h-11 rounded-xl inline-flex items-center justify-center shrink-0 tabular-nums">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#400406]">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#400406]/80">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 10: PATIENT INFORMATION & TEST PREPARATION HUB
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F6FAFC] border-t border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold text-[#BA8C74]">09 · Before You Visit</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#400406]">
                Patient Information & Test Preparation
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#400406]/75">
                Practical guidance covering appointments, documents to carry, general preparation,
                and report collection. Always confirm test-specific instructions with our desk when
                booking.
              </p>
              <div className="pt-2 flex flex-col items-start gap-2.5">
                <RouteLink
                  to="/test-preparation"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#400406] hover:underline"
                >
                  <span>Full Test Preparation Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
                <RouteLink
                  to="/patient-information"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#6A3537] hover:text-[#400406]"
                >
                  <span>Patient Information Hub</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#400406]/12 border-y border-[#400406]/12 bg-white rounded-2xl px-6 sm:px-8 border">
              {PATIENT_INFO_CATEGORIES.map((cat) => {
                const isOpen = openInfoId === cat.id;
                return (
                  <div key={cat.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenInfoId(isOpen ? '' : cat.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-[#400406]">{cat.title}</h3>
                        <p className="mt-0.5 text-xs sm:text-sm text-[#6A3537]">{cat.summary}</p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#400406] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <ul className="mt-4 pt-4 border-t border-[#400406]/10 space-y-2.5 text-sm leading-relaxed text-[#400406]/85">
                        {cat.items.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#BDBF09] shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 11: PATIENT FEEDBACK & EXPERIENCES (Zero Fake Testimonials)
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold text-[#BA8C74]">
                10 · Patient Feedback & Experiences
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#400406]">
                Experiences That Build Confidence
              </h2>
              <blockquote className="font-editorial text-2xl sm:text-3xl italic leading-snug text-[#400406]">
                “Every diagnostic visit should feel calm, clearly explained, and respectful of your
                time—from the moment you enquire to the moment your report is in hand.”
              </blockquote>
              <p className="text-sm leading-relaxed text-[#6A3537] max-w-2xl">
                Our Transparency Commitment: We do not publish unverified ratings or placeholder
                testimonials. Genuine patient reviews—referenced by service and reviewer initials
                only with written permission—are published here as they are verified by our care
                team.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#E9F1F7] border border-[#400406]/12 p-6 sm:p-8 space-y-5">
              <h3 className="text-lg font-bold text-[#400406]">
                Visited Kora Diagnostics Recently?
              </h3>
              <p className="text-sm leading-relaxed text-[#400406]/80">
                Your observations about appointment coordination, laboratory care, ultrasound,
                X-ray, ECG, TMT, or consultations help us continuously refine the patient
                experience.
              </p>
              <div className="space-y-2 text-xs text-[#6A3537] pt-1">
                <p>· Private feedback or consent-verified publication options</p>
                <p>· Reviewed directly by our patient experience coordinators</p>
              </div>
              <button
                type="button"
                onClick={onOpenFeedback}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold hover:bg-[#290204] transition-colors whitespace-nowrap"
              >
                <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                <span>Share Your Visit Feedback</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 12: FREQUENTLY ASKED QUESTIONS (Editorial Accordion)
          =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#E9F1F7]/65 border-t border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold text-[#BA8C74]">11 · Common Questions</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#400406]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-[#400406]/75 leading-relaxed">
                Straightforward answers about booking, preparing for blood tests or scans, health
                packages, consultations, and report collection.
              </p>
              <RouteLink
                to="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#400406] hover:underline pt-2"
              >
                <span>View Complete FAQ Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </RouteLink>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#400406]/12 border-t border-b border-[#400406]/12">
              {GENERAL_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 py-1 text-left"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-[#400406]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#400406]/70 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#400406]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#400406]/80 pr-8">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 13: HIGH-IMPACT APPOINTMENT & ENQUIRY CTA (Deep Burgundy)
          =================================================================== */}
      <section className="relative overflow-hidden bg-[#400406] text-[#E9F1F7] py-20 lg:py-28">
        {/* Lime Geometric Architectural Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-[#E5F77D]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 opacity-35"
        >
          <AnimatedEcgWaveform className="w-full h-16" color="#BDBF09" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold text-[#E5F77D]">
                Schedule Your Diagnostic Visit
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                Your Health Checks Start with the{' '}
                <span className="font-editorial font-normal italic text-[#E5F77D]">
                  Right Connection.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#E9F1F7]/80 max-w-xl leading-relaxed">
                Explore our diagnostic services or contact our team to plan your next appointment.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#E5F77D] transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </button>
                <RouteLink
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#E5F77D]/35 text-[#E5F77D] text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E5F77D]/20 aspect-[4/3]">
                <ClinicalArtwork
                  variant="cardiac"
                  caption="Kora Diagnostics · Appointments & Care Coordination"
                  roundedClass="rounded-none"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
