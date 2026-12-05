import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Minus,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Search,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';
import { RouteLink, useRouter } from '../router';
import {
  CENTRE_CONTACT,
  DEPARTMENTS,
  DIAGNOSTIC_JOURNEY_STAGES,
  FACILITY_SPACES,
  GENERAL_FAQS,
  HEALTH_JOURNAL_ARTICLES,
  HEALTH_PACKAGES,
  PATIENT_INFO_CATEGORIES,
  SERVICES,
  WHY_CHOOSE_PILLARS,
  type JournalArticle,
} from '../data/diagnosticsData';
import { ClinicalArtwork, ServiceIcon } from '../components/ClinicalVisuals';
import { AppointmentEnquiryForm } from '../components/AppointmentForm';

function PageHeader({
  eyebrow,
  title,
  accentTitle,
  summary,
  tone = 'ice',
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  summary: string;
  tone?: 'ice' | 'burgundy' | 'lime';
}) {
  const styles =
    tone === 'burgundy'
      ? 'bg-[#400406] text-[#E9F1F7]'
      : tone === 'lime'
      ? 'bg-[#E5F77D] text-[#400406]'
      : 'bg-[#E9F1F7] text-[#400406]';

  const kickerStyle =
    tone === 'burgundy' ? 'text-[#E5F77D]' : 'text-[#6A3537]';

  const bodyStyle =
    tone === 'burgundy' ? 'text-[#E9F1F7]/80' : 'text-[#400406]/80';

  return (
    <section className={`py-14 sm:py-20 border-b border-[#400406]/10 ${styles}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className={`text-xs font-semibold ${kickerStyle}`}>{eyebrow}</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
          {title}{' '}
          {accentTitle && (
            <span className="font-editorial font-normal italic">{accentTitle}</span>
          )}
        </h1>
        <p className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${bodyStyle}`}>
          {summary}
        </p>
      </div>
    </section>
  );
}

/* =========================================================================
   ABOUT US PAGE
   ========================================================================= */
export function AboutPage() {
  const { openBooking } = useRouter();
  return (
    <main>
      <PageHeader
        eyebrow="About Kora Diagnostics"
        title="Precision Diagnostics Built Around"
        accentTitle="Human Calm"
        summary="We created Kora Diagnostics to make essential medical testing—from routine blood work to ultrasound, X-ray, ECG, TMT, and consultations—clearer, calmer, and easier to navigate."
        tone="ice"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10]">
            <ClinicalArtwork
              variant="facility"
              caption="Representative clinical architecture · Calm hospitality-grade reception and wayfinding"
              className="w-full h-full"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl font-bold tracking-tight text-[#400406]">
              Why We Focus on Clarity Over Complexity
            </h2>
            <p className="text-base leading-relaxed text-[#400406]/80">
              Diagnostic visits often arrive during moments of uncertainty. A poorly explained
              fasting rule, a crowded waiting room, or unclear reporting instructions can add
              unnecessary stress to an already important health step.
            </p>
            <p className="text-base leading-relaxed text-[#400406]/80">
              Our team brings laboratory medicine, diagnostic imaging, cardiac testing, and doctor
              consultations into a structured, transparent environment—focusing strictly on verified
              clinical services and clear communication.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-5 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors"
              >
                Book an Appointment
              </button>
              <RouteLink
                to="/contact"
                className="px-5 py-3 rounded-lg border border-[#400406]/25 text-sm font-semibold text-[#400406] hover:bg-white transition-colors"
              >
                Visit Our Contact Page
              </RouteLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-y border-[#400406]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#400406]">Our Core Patient Commitments</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2 border-t border-[#400406]/15 pt-5">
                <p className="text-xs font-bold text-[#BA8C74] tabular-nums">{pillar.index}</p>
                <h3 className="text-lg font-bold text-[#400406]">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-[#400406]/80">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#400406] text-[#E9F1F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {FACILITY_SPACES.slice(0, 3).map((sp) => (
            <div key={sp.id} className="space-y-3">
              <div className="aspect-[4/3]">
                <ClinicalArtwork
                  variant={sp.visualKey}
                  showCaption={false}
                  className="w-full h-full min-h-[180px]"
                />
              </div>
              <p className="text-xs text-[#E5F77D]">{sp.category}</p>
              <h3 className="text-lg font-bold text-white">{sp.title}</h3>
              <p className="text-xs text-[#E9F1F7]/75 leading-relaxed">{sp.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   HEALTH PACKAGES PAGE
   ========================================================================= */
export function HealthPackagesPage() {
  const { openBooking } = useRouter();
  const [selectedId, setSelectedId] = useState<string>(HEALTH_PACKAGES[1].id);
  const selectedPkg = HEALTH_PACKAGES.find((p) => p.id === selectedId) || HEALTH_PACKAGES[0];

  return (
    <main>
      <PageHeader
        eyebrow="Preventive Health Checks"
        title="Health Packages Designed for"
        accentTitle="Proactive Clarity"
        summary="Compare our structured diagnostic pathways combining blood laboratory screening, ultrasound, X-ray, ECG, TMT, and optional doctor consultation. Contact our desk for current test inclusions and fee schedules."
        tone="lime"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Interactive Package Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              {HEALTH_PACKAGES.map((pkg, idx) => {
                const active = pkg.id === selectedPkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedId(pkg.id)}
                    className={`w-full text-left rounded-2xl p-6 border transition-colors ${
                      active
                        ? 'bg-[#400406] text-[#E9F1F7] border-[#400406]'
                        : 'bg-white text-[#400406] border-[#400406]/12 hover:bg-[#E9F1F7]'
                    }`}
                  >
                    <p className={`text-xs font-semibold ${active ? 'text-[#E5F77D]' : 'text-[#BA8C74]'}`}>
                      0{idx + 1} · {pkg.category}
                    </p>
                    <h2 className="mt-1 text-xl font-bold">{pkg.name}</h2>
                    <p className={`mt-2 text-sm leading-relaxed ${active ? 'text-[#E9F1F7]/80' : 'text-[#400406]/75'}`}>
                      {pkg.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#400406]/12 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="aspect-[16/8]">
                  <ClinicalArtwork
                    variant="packages"
                    caption={`Diagnostic pathway overview · ${selectedPkg.name}`}
                    className="w-full h-full min-h-[200px]"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#BA8C74]">{selectedPkg.category}</p>
                  <h2 className="mt-1 text-3xl font-bold text-[#400406]">{selectedPkg.name}</h2>
                  <p className="mt-3 text-base text-[#400406]/80 leading-relaxed">
                    {selectedPkg.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#400406]/10">
                  <div>
                    <h3 className="text-xs font-semibold text-[#6A3537]">Included Diagnostic Domains</h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#400406]">
                      {selectedPkg.includedDomains.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#400406]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xs font-semibold text-[#6A3537]">Who It Suits</h3>
                      <p className="mt-1.5 text-sm text-[#400406]/80 leading-relaxed">
                        {selectedPkg.suitableFor}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-[#6A3537]">Preparation Guidance</h3>
                      <p className="mt-1.5 text-sm text-[#400406]/80 leading-relaxed">
                        {selectedPkg.preparationSummary}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-[#6A3537]">{selectedPkg.enquiryNote}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#400406]/10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBooking(`Health Packages — ${selectedPkg.name}`)}
                  className="px-6 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors"
                >
                  Enquire About {selectedPkg.name}
                </button>
                <RouteLink
                  to="/test-preparation"
                  className="px-4 py-3 text-sm font-semibold text-[#400406] hover:underline"
                >
                  Preparation Checklist
                </RouteLink>
              </div>
            </div>
          </div>

          {/* Full Comparison Table */}
          <div className="rounded-2xl bg-[#E9F1F7] border border-[#400406]/12 p-6 sm:p-8 overflow-x-auto">
            <h2 className="text-2xl font-bold text-[#400406]">Side-by-Side Package Comparison</h2>
            <p className="mt-1 text-sm text-[#6A3537]">
              Our front desk shares current individual test breakdowns and fee details upon enquiry.
            </p>
            <table className="mt-6 w-full min-w-[660px] text-left border-collapse text-sm bg-white rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-[#400406] text-[#E5F77D] text-xs font-semibold">
                  <th className="py-3.5 px-4">Health Package</th>
                  <th className="py-3.5 px-3 text-center">Blood Labs</th>
                  <th className="py-3.5 px-3 text-center">Ultrasound</th>
                  <th className="py-3.5 px-3 text-center">X-Ray</th>
                  <th className="py-3.5 px-3 text-center">ECG</th>
                  <th className="py-3.5 px-3 text-center">TMT</th>
                  <th className="py-3.5 px-3 text-center">Consult</th>
                  <th className="py-3.5 px-4 text-right">Enquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#400406]/10">
                {HEALTH_PACKAGES.map((pkg) => (
                  <tr key={pkg.id}>
                    <td className="py-4 px-4 font-bold text-[#400406]">{pkg.name}</td>
                    {(
                      ['bloodLabs', 'ultrasound', 'xray', 'ecg', 'tmt', 'consultation'] as const
                    ).map((k) => (
                      <td key={k} className="py-4 px-3 text-center">
                        {pkg.modalities[k] ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#E5F77D] text-[#400406]">
                            <Check className="w-3.5 h-3.5" aria-label="Included" />
                          </span>
                        ) : (
                          <Minus className="w-4 h-4 mx-auto text-[#400406]/25" aria-label="Not included" />
                        )}
                      </td>
                    ))}
                    <td className="py-4 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openBooking(`Health Packages — ${pkg.name}`)}
                        className="text-xs font-bold text-[#400406] underline underline-offset-4 hover:text-[#6A3537]"
                      >
                        Enquire Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   DEPARTMENTS PAGE
   ========================================================================= */
export function DepartmentsPage() {
  const { openBooking } = useRouter();
  return (
    <main>
      <PageHeader
        eyebrow="Clinical Divisions"
        title="Departments &"
        accentTitle="Diagnostic Specialties"
        summary="Five coordinated clinical divisions aligning blood laboratory science, imaging, non-invasive cardiology, preventive medicine, and women’s diagnostic care."
        tone="ice"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {DEPARTMENTS.map((dept) => (
            <article
              key={dept.id}
              className="rounded-2xl bg-white border border-[#400406]/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-2">
                <p className="text-xs font-bold text-[#BA8C74] tabular-nums">
                  Department {dept.index}
                </p>
                <h2 className="text-2xl font-bold text-[#400406]">{dept.name}</h2>
                <p className="text-sm leading-relaxed text-[#400406]/80">{dept.summary}</p>
              </div>
              <div className="lg:col-span-4 space-y-2">
                <h3 className="text-xs font-semibold text-[#6A3537]">Available Services</h3>
                <ul className="space-y-2 text-sm text-[#400406]/85">
                  {dept.consultationServices.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#400406]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#6A3537]">Linked Diagnostics</p>
                  <p className="mt-1 text-sm text-[#400406]">{dept.linkedDiagnostics.join(' · ')}</p>
                  <p className="mt-3 text-xs text-[#6A3537] leading-relaxed">{dept.scheduleNote}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking(`Doctor Consultation — ${dept.name}`)}
                  className="px-4 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-xs font-bold hover:bg-[#A6A806] transition-colors self-start whitespace-nowrap"
                >
                  Enquire About Slot
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   DOCTOR CONSULTATION PAGE
   ========================================================================= */
export function DoctorConsultationPage() {
  const { openBooking } = useRouter();
  return (
    <main>
      <PageHeader
        eyebrow="Medical Consultation"
        title="Doctor Consultation Connected to"
        accentTitle="Your Diagnostics"
        summary="Schedule consultations to discuss preventive health packages, clarify clinician-recommended diagnostic pathways, or review completed blood, imaging, and cardiac reports."
        tone="burgundy"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-bold text-[#400406]">
              Verified Specialist Schedules Shared Directly on Enquiry
            </h2>
            <p className="text-base leading-relaxed text-[#400406]/80">
              To maintain complete accuracy, Kora Diagnostics shares verified consulting doctor
              details, qualifications, and up-to-date outpatient timings directly through our
              appointment desk rather than publishing unverified placeholders.
            </p>
            <div className="space-y-4 pt-2">
              {DEPARTMENTS.slice(0, 3).map((d) => (
                <div key={d.id} className="rounded-xl bg-white border border-[#400406]/10 p-5">
                  <p className="text-xs font-semibold text-[#BA8C74]">Department {d.index}</p>
                  <h3 className="mt-1 text-lg font-bold text-[#400406]">{d.name}</h3>
                  <p className="mt-1.5 text-sm text-[#400406]/80">{d.summary}</p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBooking('Doctor Consultation')}
                className="px-6 py-3.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors"
              >
                Request Consultation Appointment
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3]">
              <ClinicalArtwork
                variant="consultation"
                caption="Representative clinical visual · Calm, private doctor consultation suite"
                className="w-full h-full"
              />
            </div>
            <div className="rounded-2xl bg-[#E9F1F7] p-6 border border-[#400406]/10 space-y-3">
              <h3 className="text-lg font-bold text-[#400406]">What to Bring to Your Consultation</h3>
              <ul className="space-y-2 text-sm text-[#400406]/85">
                <li>· Recent blood laboratory reports, ultrasound scans, X-rays, or ECG tracings</li>
                <li>· A list of current prescribed medicines and supplements</li>
                <li>· Key questions you would like to cover with your consulting doctor</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   PATIENT INFORMATION PAGE
   ========================================================================= */
export function PatientInformationPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Patient Guide"
        title="Patient Information &"
        accentTitle="Visit Planning"
        summary="Everything you need to know before visiting Kora Diagnostics—covering appointment scheduling, required documents, visit flow, and report collection."
        tone="ice"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PATIENT_INFO_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="rounded-2xl bg-white border border-[#400406]/10 p-6 sm:p-8 space-y-4"
              >
                <p className="text-xs font-bold text-[#BA8C74] tabular-nums">0{idx + 1}</p>
                <h2 className="text-2xl font-bold text-[#400406]">{cat.title}</h2>
                <p className="text-sm text-[#6A3537]">{cat.summary}</p>
                <ul className="space-y-2.5 pt-2 text-sm text-[#400406]/85 leading-relaxed">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#BDBF09] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#400406] text-[#E9F1F7] p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-white">Five-Stage Visit Overview</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {DIAGNOSTIC_JOURNEY_STAGES.map((st) => (
                <div key={st.step} className="space-y-1.5">
                  <p className="text-xs font-bold text-[#E5F77D] tabular-nums">Stage {st.step}</p>
                  <h3 className="text-base font-bold text-white">{st.title}</h3>
                  <p className="text-xs leading-relaxed text-[#E9F1F7]/75">{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   TEST PREPARATION GUIDE PAGE
   ========================================================================= */
export function TestPreparationPage() {
  const { openBooking } = useRouter();
  const [filterId, setFilterId] = useState<string>('all');
  const coreServices = SERVICES.slice(0, 5);
  const filtered =
    filterId === 'all' ? coreServices : coreServices.filter((s) => s.id === filterId);

  return (
    <main>
      <PageHeader
        eyebrow="Pre-Visit Preparation"
        title="Test Preparation"
        accentTitle="Guide"
        summary="General preparation checklists for blood laboratory testing, ultrasound, X-ray, ECG, and TMT. Always confirm exact procedure instructions with our appointment desk when scheduling."
        tone="lime"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              type="button"
              onClick={() => setFilterId('all')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                filterId === 'all'
                  ? 'bg-[#400406] text-[#E5F77D]'
                  : 'bg-[#E9F1F7] text-[#400406] hover:bg-[#DCE8F2]'
              }`}
            >
              All Diagnostic Tests
            </button>
            {coreServices.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => setFilterId(svc.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  filterId === svc.id
                    ? 'bg-[#400406] text-[#E5F77D]'
                    : 'bg-[#E9F1F7] text-[#400406] hover:bg-[#DCE8F2]'
                }`}
              >
                <ServiceIcon id={svc.id} className="w-4 h-4" />
                <span>{svc.shortName}</span>
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {filtered.map((svc) => (
              <article
                key={svc.id}
                className="rounded-2xl bg-white border border-[#400406]/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-4 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#BA8C74]">
                    <ServiceIcon id={svc.id} className="w-4 h-4 text-[#400406]" />
                    <span>{svc.name}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#400406]">{svc.shortName} Preparation</h2>
                  <p className="text-sm text-[#400406]/75 leading-relaxed">{svc.appointmentInfo}</p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openBooking(svc.name)}
                      className="px-4 py-2 rounded-lg bg-[#BDBF09] text-[#400406] text-xs font-bold hover:bg-[#A6A806]"
                    >
                      Book {svc.shortName}
                    </button>
                    <RouteLink
                      to={svc.route}
                      className="px-3 py-2 text-xs font-semibold text-[#400406] hover:underline"
                    >
                      Service Details
                    </RouteLink>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <ul className="space-y-3">
                    {svc.preparationNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#400406]/85 leading-relaxed"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E5F77D] text-[#400406] inline-flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   FAQ PAGE
   ========================================================================= */
export function FaqPage() {
  const [query, setQuery] = useState('');
  const [openKey, setOpenKey] = useState<string>('general-0');

  const allFaqs = [
    ...GENERAL_FAQS.map((f, i) => ({
      key: `general-${i}`,
      category: 'General & Appointments',
      ...f,
    })),
    ...SERVICES.slice(0, 5).flatMap((svc) =>
      svc.faqs.map((f, i) => ({
        key: `${svc.id}-${i}`,
        category: svc.shortName,
        ...f,
      }))
    ),
  ];

  const visibleFaqs = query.trim()
    ? allFaqs.filter(
        (f) =>
          f.question.toLowerCase().includes(query.toLowerCase()) ||
          f.answer.toLowerCase().includes(query.toLowerCase()) ||
          f.category.toLowerCase().includes(query.toLowerCase())
      )
    : allFaqs;

  return (
    <main>
      <PageHeader
        eyebrow="Help Centre"
        title="Frequently Asked"
        accentTitle="Questions"
        summary="Clear answers regarding diagnostic services, appointment booking, test preparation, health packages, consultations, and report collection."
        tone="ice"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative mb-10">
            <Search
              className="w-4 h-4 text-[#6A3537] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search diagnostic questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by service or topic (e.g., fasting, ultrasound, X-ray, TMT, reports)"
              className="w-full rounded-xl border border-[#400406]/20 bg-white pl-11 pr-4 py-3.5 text-sm text-[#400406] placeholder:text-[#400406]/45"
            />
          </div>

          {visibleFaqs.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#400406]/12 p-8 text-center">
              <p className="text-base font-bold text-[#400406]">No matching questions found.</p>
              <p className="mt-2 text-sm text-[#6A3537]">
                Please contact our reception desk directly and our coordinators will assist you.
              </p>
              <RouteLink
                to="/contact"
                className="mt-4 inline-block px-5 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold"
              >
                Contact Our Team
              </RouteLink>
            </div>
          ) : (
            <div className="divide-y divide-[#400406]/12 border-y border-[#400406]/12 bg-white rounded-2xl px-6 sm:px-8 border">
              {visibleFaqs.map((item) => {
                const open = openKey === item.key;
                return (
                  <div key={item.key} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenKey(open ? '' : item.key)}
                      aria-expanded={open}
                      className="w-full flex items-start justify-between gap-4 text-left"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#BA8C74]">{item.category}</p>
                        <h2 className="mt-0.5 text-base sm:text-lg font-bold text-[#400406]">
                          {item.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#400406] shrink-0 mt-1 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#400406]/80">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   CONTACT US PAGE
   ========================================================================= */
export function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Appointments & Enquiries"
        title="Connect With"
        accentTitle="Kora Diagnostics"
        summary="Reach our front-desk coordinators to schedule blood laboratory testing, ultrasound, X-ray, ECG, TMT, health packages, or doctor consultations."
        tone="burgundy"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#400406]">
              Centre Contact Details
            </h2>

            <div className="space-y-4 text-sm text-[#400406]">
              <div className="rounded-xl bg-white border border-[#400406]/10 p-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#BA8C74] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#6A3537]">Telephone</p>
                  <a
                    href={CENTRE_CONTACT.phoneHref}
                    className="mt-0.5 block text-base font-bold text-[#400406] tabular-nums hover:underline"
                  >
                    {CENTRE_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#400406]/10 p-5 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#BA8C74] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#6A3537]">Email Desk</p>
                  <a
                    href={`mailto:${CENTRE_CONTACT.email}`}
                    className="mt-0.5 block text-base font-bold text-[#400406] break-all hover:underline"
                  >
                    {CENTRE_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#400406]/10 p-5 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#BA8C74] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#6A3537]">Centre Address</p>
                  <p className="mt-0.5 text-sm font-medium text-[#400406]">
                    {CENTRE_CONTACT.addressLine1}
                    <br />
                    {CENTRE_CONTACT.addressLine2}
                  </p>
                  <a
                    href={CENTRE_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#400406] underline underline-offset-4"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#400406]/10 p-5 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#BA8C74] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#6A3537]">Operating Hours</p>
                  <p className="mt-0.5 text-sm text-[#400406] tabular-nums">
                    {CENTRE_CONTACT.hoursWeekday}
                    <br />
                    {CENTRE_CONTACT.hoursSunday}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#400406]/12 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#400406]">Appointment Enquiry Form</h2>
              <p className="mt-1.5 text-sm text-[#6A3537]">
                Complete the fields below and our coordinators will reach out to confirm your slot
                and any pre-test preparation instructions.
              </p>
              <div className="mt-6">
                <AppointmentEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   BLOG / HEALTH INFORMATION PAGE
   ========================================================================= */
export function HealthJournalPage() {
  const { openBooking } = useRouter();
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  if (activeArticle) {
    return (
      <main>
        <section className="py-14 sm:py-20 bg-[#E9F1F7] border-b border-[#400406]/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#400406] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Health Information
            </button>
            <div className="flex items-center gap-2 text-xs font-medium text-[#6A3537]">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#400406] leading-[1.08]">
              {activeArticle.title}
            </h1>
            <p className="text-base sm:text-lg text-[#400406]/80 leading-relaxed">
              {activeArticle.excerpt}
            </p>
          </div>
        </section>

        <section className="py-14 lg:py-20 bg-[#F6FAFC]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="aspect-[16/9]">
              <ClinicalArtwork
                variant={activeArticle.visualKey}
                caption={`Representative clinical visual · ${activeArticle.category}`}
                className="w-full h-full"
              />
            </div>

            <div className="space-y-8">
              {activeArticle.sections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h2 className="text-2xl font-bold text-[#400406]">{sec.heading}</h2>
                  <p className="text-base leading-relaxed text-[#400406]/85">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#E9F1F7] p-6 border border-[#400406]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#6A3537] max-w-xl">
                Informational note: Articles in our Health Information library provide general
                patient guidance and do not replace advice from your treating physician.
              </p>
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-5 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-xs font-bold whitespace-nowrap self-start sm:self-auto"
              >
                Book a Consultation or Test
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <PageHeader
        eyebrow="Patient Education Library"
        title="Health Information &"
        accentTitle="Diagnostic Guides"
        summary="Plain-language guides prepared to help patients understand blood laboratory preparation, ultrasound and X-ray imaging, cardiac testing, and preventive health check planning."
        tone="ice"
      />

      <section className="py-16 lg:py-24 bg-[#F6FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {HEALTH_JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="rounded-2xl bg-white border border-[#400406]/12 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9]">
                  <ClinicalArtwork
                    variant={article.visualKey}
                    showCaption={false}
                    roundedClass="rounded-none"
                    className="w-full h-full min-h-[200px]"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6A3537]">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#400406] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#400406]/80">{article.excerpt}</p>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-6">
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(article);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#400406] hover:underline"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   PRIVACY POLICY PAGE
   ========================================================================= */
export function PrivacyPolicyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        summary="How Kora Diagnostics handles website enquiry details, respects patient confidentiality, and limits data collection on general contact forms."
        tone="ice"
      />
      <section className="py-16 lg:py-20 bg-[#F6FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#400406]/85">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">1. Information We Collect via Website Enquiries</h2>
            <p>
              When you submit an appointment enquiry on our website, we collect only the basic
              contact and scheduling details required to respond: your full name, phone number,
              email address, selected diagnostic service, preferred appointment date, and any
              optional scheduling message.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">2. Sensitive Clinical Details</h2>
            <p>
              Please do not submit confidential medical records, personal diagnostic reports, or
              detailed clinical histories through general web enquiry forms. Clinical prescriptions
              and medical histories are handled directly in person or through verified clinical
              channels at the centre.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">3. How Enquiry Details Are Used</h2>
            <p>
              Enquiry details are used solely to coordinate your diagnostic appointment, share
              centre-approved test preparation instructions, and respond to your service questions.
              We do not sell or trade visitor contact information.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">4. Contacting Us Regarding Privacy</h2>
            <p>
              For questions or data removal requests regarding your website enquiry, please email{' '}
              <a href={`mailto:${CENTRE_CONTACT.email}`} className="font-semibold underline">
                {CENTRE_CONTACT.email}
              </a>{' '}
              or call {CENTRE_CONTACT.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   TERMS & CONDITIONS PAGE
   ========================================================================= */
export function TermsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal & Policies"
        title="Terms & Conditions"
        summary="General terms governing use of the Kora Diagnostics website, appointment enquiries, and informational patient resources."
        tone="ice"
      />
      <section className="py-16 lg:py-20 bg-[#F6FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#400406]/85">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">1. Informational Website Content</h2>
            <p>
              Content published on the Kora Diagnostics website—including service descriptions,
              general test preparation outlines, and health information articles—is provided for
              general patient orientation and does not constitute medical diagnosis or clinical
              advice. Always consult a qualified physician regarding personal medical decisions.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">2. Appointment Enquiries & Scheduling</h2>
            <p>
              Submitting an online appointment enquiry initiates scheduling coordination and does
              not guarantee an immediate time slot until confirmed directly by our reception desk.
              Certain investigations—including ultrasound, X-ray, and TMT—may require a clinician’s
              written referral and regulatory documentation.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">3. Representative Visuals</h2>
            <p>
              Illustrative visuals displayed across this website are labelled clearly as
              representative clinical visuals and are intended to communicate service workflows and
              patient-centred design principles.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#400406]">4. Emergency Notice</h2>
            <p>
              Kora Diagnostics is a scheduled diagnostic and consultation centre. If you experience
              a medical emergency, please contact your nearest emergency hospital or local emergency
              services immediately.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================================
   404 ERROR PAGE
   ========================================================================= */
export function NotFoundPage() {
  const { openBooking } = useRouter();
  return (
    <main className="py-24 sm:py-32 bg-[#E9F1F7]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-sm font-bold text-[#BA8C74] tabular-nums">Error 404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#400406]">
          We Couldn’t Find That Page
        </h1>
        <p className="text-base text-[#400406]/80 max-w-xl mx-auto leading-relaxed">
          The diagnostic service or information page you were looking for may have moved. You can
          return to the homepage, explore our core services, or book an appointment directly.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <RouteLink
            to="/"
            className="px-6 py-3 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold hover:bg-[#290204] transition-colors"
          >
            Return to Homepage
          </RouteLink>
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-6 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors"
          >
            Book an Appointment
          </button>
        </div>
      </div>
    </main>
  );
}
