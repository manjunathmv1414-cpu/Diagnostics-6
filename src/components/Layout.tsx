import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageSquare,
} from 'lucide-react';
import { RouteLink, useRouter } from '../router';
import { CENTRE_CONTACT, SERVICES } from '../data/diagnosticsData';
import { KoraLogoMark, ServiceIcon } from './ClinicalVisuals';

export function SiteHeader() {
  const { path, openBooking } = useRouter();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const closeAll = () => {
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6FAFC]/95 backdrop-blur-md border-b border-[#400406]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <RouteLink
          to="/"
          onClick={closeAll}
          className="inline-flex items-center gap-2.5 text-[#400406] font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
        >
          <KoraLogoMark className="shrink-0" />
          <span>{CENTRE_CONTACT.brandName}</span>
        </RouteLink>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#400406]/80"
        >
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 py-1.5 transition-colors hover:text-[#400406] whitespace-nowrap shrink-0 ${
                path.startsWith('/services') ? 'text-[#400406] font-semibold' : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-[540px] rounded-2xl bg-white border border-[#400406]/12 shadow-xl p-5 grid grid-cols-2 gap-2">
                {SERVICES.map((svc) => (
                  <RouteLink
                    key={svc.id}
                    to={svc.route}
                    onClick={closeAll}
                    className="group flex items-start gap-3 rounded-xl p-3 hover:bg-[#E9F1F7] transition-colors"
                  >
                    <span className="mt-0.5 text-[#400406] group-hover:text-[#400406] shrink-0">
                      <ServiceIcon id={svc.id} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#400406] leading-snug">
                        {svc.shortName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6A3537] line-clamp-1">
                        {svc.tagline}
                      </p>
                    </div>
                  </RouteLink>
                ))}
                <div className="col-span-2 mt-2 pt-3 border-t border-[#400406]/10 flex items-center justify-between px-2">
                  <RouteLink
                    to="/test-preparation"
                    onClick={closeAll}
                    className="text-xs font-semibold text-[#400406] hover:underline"
                  >
                    Test Preparation Guide
                  </RouteLink>
                  <RouteLink
                    to="/faq"
                    onClick={closeAll}
                    className="text-xs font-semibold text-[#6A3537] hover:text-[#400406]"
                  >
                    Diagnostic FAQs
                  </RouteLink>
                </div>
              </div>
            )}
          </div>

          <RouteLink
            to="/health-packages"
            onClick={closeAll}
            ariaCurrent={path === '/health-packages' ? 'page' : undefined}
            className={`py-1.5 hover:text-[#400406] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              path === '/health-packages' ? 'text-[#400406] font-semibold underline' : ''
            }`}
          >
            Health Packages
          </RouteLink>

          <RouteLink
            to="/departments"
            onClick={closeAll}
            ariaCurrent={path === '/departments' || path === '/doctor-consultation' ? 'page' : undefined}
            className={`py-1.5 hover:text-[#400406] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              path === '/departments' || path === '/doctor-consultation'
                ? 'text-[#400406] font-semibold underline'
                : ''
            }`}
          >
            Departments
          </RouteLink>

          <RouteLink
            to="/patient-information"
            onClick={closeAll}
            ariaCurrent={path === '/patient-information' ? 'page' : undefined}
            className={`py-1.5 hover:text-[#400406] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              path === '/patient-information' ? 'text-[#400406] font-semibold underline' : ''
            }`}
          >
            Patient Info
          </RouteLink>

          <RouteLink
            to="/contact"
            onClick={closeAll}
            ariaCurrent={path === '/contact' ? 'page' : undefined}
            className={`py-1.5 hover:text-[#400406] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
              path === '/contact' ? 'text-[#400406] font-semibold underline' : ''
            }`}
          >
            Contact
          </RouteLink>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openBooking()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap shrink-0"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#400406]/15 text-[#400406] hover:bg-[#E9F1F7] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#400406]/10 bg-[#F6FAFC] px-4 sm:px-6 py-6 max-h-[82vh] overflow-y-auto">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#6A3537] mb-3">Diagnostic Services</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {SERVICES.map((svc) => (
                  <RouteLink
                    key={svc.id}
                    to={svc.route}
                    onClick={closeAll}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#400406] hover:bg-[#E9F1F7]"
                  >
                    <ServiceIcon id={svc.id} className="w-4 h-4 shrink-0" />
                    <span>{svc.shortName}</span>
                  </RouteLink>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#400406]/10 grid grid-cols-2 gap-2 text-sm font-medium text-[#400406]">
              <RouteLink to="/about" onClick={closeAll} className="py-2 hover:underline">
                About Us
              </RouteLink>
              <RouteLink to="/doctor-consultation" onClick={closeAll} className="py-2 hover:underline">
                Doctor Consultation
              </RouteLink>
              <RouteLink to="/patient-information" onClick={closeAll} className="py-2 hover:underline">
                Patient Information
              </RouteLink>
              <RouteLink to="/test-preparation" onClick={closeAll} className="py-2 hover:underline">
                Test Preparation
              </RouteLink>
              <RouteLink to="/health-journal" onClick={closeAll} className="py-2 hover:underline">
                Health Journal
              </RouteLink>
              <RouteLink to="/faq" onClick={closeAll} className="py-2 hover:underline">
                FAQs
              </RouteLink>
              <RouteLink to="/contact" onClick={closeAll} className="py-2 hover:underline">
                Contact Us
              </RouteLink>
            </div>

            <div className="pt-4 border-t border-[#400406]/10 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  openBooking();
                }}
                className="w-full sm:w-auto px-5 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold text-center"
              >
                Book an Appointment
              </button>
              <a
                href={CENTRE_CONTACT.phoneHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#400406]/20 text-sm font-semibold text-[#400406]"
              >
                <Phone className="w-4 h-4" />
                {CENTRE_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function FloatingDesktopCta() {
  const { openBooking } = useRouter();
  return (
    <div className="hidden xl:flex fixed bottom-6 right-6 z-30 items-center gap-2">
      <a
        href={CENTRE_CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp appointment enquiry"
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#400406] text-[#E5F77D] border border-[#E5F77D]/25 shadow-lg hover:bg-[#290204] transition-transform duration-150 hover:-translate-y-0.5"
      >
        <MessageSquare className="w-4 h-4" />
      </a>
      <button
        type="button"
        onClick={() => openBooking()}
        className="px-5 py-3 rounded-full bg-[#BDBF09] text-[#400406] text-xs font-bold shadow-lg hover:bg-[#A6A806] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
      >
        Book Appointment
      </button>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#400406] text-[#E9F1F7] border-t border-[#E5F77D]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#E9F1F7]/12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3 space-y-5">
            <RouteLink
              to="/"
              className="inline-flex items-center gap-2.5 text-[#E5F77D] font-display text-xl font-bold tracking-tight"
            >
              <KoraLogoMark inverted />
              <span>{CENTRE_CONTACT.brandName}</span>
            </RouteLink>
            <p className="text-sm leading-relaxed text-[#E9F1F7]/80">
              A contemporary diagnostics centre bringing together blood laboratory services,
              ultrasound, digital X-ray, ECG, TMT, preventive health packages, and specialist
              doctor consultations in a calm, patient-first setting.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs font-medium text-[#E5F77D]">
              <a
                href={CENTRE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                WhatsApp
              </a>
              <span aria-hidden="true" className="text-[#BA8C74]">·</span>
              <a
                href={CENTRE_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Google Maps
              </a>
              <span aria-hidden="true" className="text-[#BA8C74]">·</span>
              <RouteLink to="/contact" className="hover:underline">
                Enquiry Desk
              </RouteLink>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#E5F77D] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#E9F1F7]/80">
              <li>
                <RouteLink to="/" className="hover:text-[#E5F77D] transition-colors">
                  Home
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/about" className="hover:text-[#E5F77D] transition-colors">
                  About Us
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/health-packages" className="hover:text-[#E5F77D] transition-colors">
                  Health Packages
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/departments" className="hover:text-[#E5F77D] transition-colors">
                  Departments
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/doctor-consultation" className="hover:text-[#E5F77D] transition-colors">
                  Doctor Consultation
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/patient-information" className="hover:text-[#E5F77D] transition-colors">
                  Patient Information
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/health-journal" className="hover:text-[#E5F77D] transition-colors">
                  Health Information
                </RouteLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Diagnostic Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E5F77D] mb-4">Diagnostic Services</h3>
            <ul className="space-y-2.5 text-sm text-[#E9F1F7]/80">
              <li>
                <RouteLink to="/services/blood-labs" className="hover:text-[#E5F77D] transition-colors">
                  Blood Labs
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/services/ultrasound" className="hover:text-[#E5F77D] transition-colors">
                  Ultrasound
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/services/x-ray" className="hover:text-[#E5F77D] transition-colors">
                  X-Ray
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/services/ecg" className="hover:text-[#E5F77D] transition-colors">
                  ECG
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/services/tmt" className="hover:text-[#E5F77D] transition-colors">
                  TMT
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/test-preparation" className="hover:text-[#E5F77D] transition-colors">
                  Test Preparation Guide
                </RouteLink>
              </li>
              <li>
                <RouteLink to="/faq" className="hover:text-[#E5F77D] transition-colors">
                  Frequently Asked Questions
                </RouteLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Map */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#E5F77D]">Contact & Location</h3>
            <ul className="space-y-3 text-sm text-[#E9F1F7]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#BDBF09] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={CENTRE_CONTACT.phoneHref} className="hover:text-[#E5F77D] tabular-nums">
                  {CENTRE_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#BDBF09] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${CENTRE_CONTACT.email}`} className="hover:text-[#E5F77D] break-all">
                  {CENTRE_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#BDBF09] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {CENTRE_CONTACT.addressLine1}, {CENTRE_CONTACT.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#BDBF09] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="tabular-nums">
                  {CENTRE_CONTACT.hoursWeekday}
                  <br />
                  {CENTRE_CONTACT.hoursSunday}
                </span>
              </li>
            </ul>

            <a
              href={CENTRE_CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 flex items-center justify-between rounded-xl border border-[#E5F77D]/20 bg-[#290204] px-4 py-3 text-xs text-[#E9F1F7] hover:border-[#BDBF09] transition-colors"
            >
              <div>
                <p className="font-semibold text-[#E5F77D]">Directions on Google Maps</p>
                <p className="mt-0.5 text-[#E9F1F7]/70">
                  Indiranagar 100 Feet Road · Bengaluru
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#BDBF09] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E9F1F7]/70">
          <p>© {new Date().getFullYear()} {CENTRE_CONTACT.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <RouteLink to="/privacy-policy" className="hover:text-[#E5F77D] transition-colors">
              Privacy Policy
            </RouteLink>
            <RouteLink to="/terms" className="hover:text-[#E5F77D] transition-colors">
              Terms & Conditions
            </RouteLink>
            <RouteLink to="/contact" className="hover:text-[#E5F77D] transition-colors">
              Contact Desk
            </RouteLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
