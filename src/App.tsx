/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './router';
import { FloatingDesktopCta, SiteFooter, SiteHeader } from './components/Layout';
import { AppointmentModal, PatientFeedbackModal } from './components/AppointmentForm';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import {
  AboutPage,
  ContactPage,
  DepartmentsPage,
  DoctorConsultationPage,
  FaqPage,
  HealthJournalPage,
  HealthPackagesPage,
  NotFoundPage,
  PatientInformationPage,
  PrivacyPolicyPage,
  TermsPage,
  TestPreparationPage,
} from './pages/InnerPages';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Kora Diagnostics – Precision Medical Testing & Patient-First Care',
  '/about': 'About Us – Kora Diagnostics',
  '/services/blood-labs': 'Blood Laboratory Services – Kora Diagnostics',
  '/services/ultrasound': 'Ultrasound Services – Kora Diagnostics',
  '/services/x-ray': 'X-Ray Services – Kora Diagnostics',
  '/services/ecg': 'ECG Services – Kora Diagnostics',
  '/services/tmt': 'TMT Services – Kora Diagnostics',
  '/health-packages': 'Health Packages – Kora Diagnostics',
  '/departments': 'Departments – Kora Diagnostics',
  '/doctor-consultation': 'Doctor Consultation – Kora Diagnostics',
  '/patient-information': 'Patient Information – Kora Diagnostics',
  '/test-preparation': 'Test Preparation Guide – Kora Diagnostics',
  '/faq': 'Frequently Asked Questions – Kora Diagnostics',
  '/contact': 'Contact Us – Kora Diagnostics',
  '/health-journal': 'Health Information – Kora Diagnostics',
  '/privacy-policy': 'Privacy Policy – Kora Diagnostics',
  '/terms': 'Terms & Conditions – Kora Diagnostics',
  '/404': 'Page Not Found – Kora Diagnostics',
};

function PageSwitch({ onOpenFeedback }: { onOpenFeedback: () => void }) {
  const { path } = useRouter();

  useEffect(() => {
    document.title = ROUTE_TITLES[path] || 'Page Not Found – Kora Diagnostics';
  }, [path]);

  switch (path) {
    case '/':
      return <HomePage onOpenFeedback={onOpenFeedback} />;
    case '/about':
      return <AboutPage />;
    case '/services/blood-labs':
      return <ServiceDetailPage serviceId="blood-labs" />;
    case '/services/ultrasound':
      return <ServiceDetailPage serviceId="ultrasound" />;
    case '/services/x-ray':
      return <ServiceDetailPage serviceId="x-ray" />;
    case '/services/ecg':
      return <ServiceDetailPage serviceId="ecg" />;
    case '/services/tmt':
      return <ServiceDetailPage serviceId="tmt" />;
    case '/health-packages':
      return <HealthPackagesPage />;
    case '/departments':
      return <DepartmentsPage />;
    case '/doctor-consultation':
      return <DoctorConsultationPage />;
    case '/patient-information':
      return <PatientInformationPage />;
    case '/test-preparation':
      return <TestPreparationPage />;
    case '/faq':
      return <FaqPage />;
    case '/contact':
      return <ContactPage />;
    case '/health-journal':
      return <HealthJournalPage />;
    case '/privacy-policy':
      return <PrivacyPolicyPage />;
    case '/terms':
      return <TermsPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string>('');
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const handleOpenBooking = (service?: string) => {
    setBookingService(service || '');
    setBookingOpen(true);
  };

  return (
    <RouterProvider onOpenBooking={handleOpenBooking}>
      <div className="min-h-screen flex flex-col bg-[#F6FAFC] text-[#400406]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#400406] focus:text-[#E5F77D] focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <div id="main-content" className="flex-1">
          <PageSwitch onOpenFeedback={() => setFeedbackOpen(true)} />
        </div>
        <SiteFooter />
        <FloatingDesktopCta />
        <AppointmentModal
          open={bookingOpen}
          defaultService={bookingService}
          onClose={() => setBookingOpen(false)}
        />
        <PatientFeedbackModal
          open={feedbackOpen}
          onClose={() => setFeedbackOpen(false)}
        />
      </div>
    </RouterProvider>
  );
}
