import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, X, PhoneCall, MessageSquare } from 'lucide-react';
import { CENTRE_CONTACT } from '../data/diagnosticsData';

const SERVICE_OPTIONS = [
  'Blood Laboratory Services',
  'Ultrasound Services',
  'X-Ray Services',
  'ECG Services',
  'TMT Services',
  'Health Packages',
  'Doctor Consultation',
  'General Diagnostic Enquiry',
];

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  preferredDate?: string;
}

export function AppointmentEnquiryForm({
  defaultService = '',
  compact = false,
  onSuccess,
}: {
  defaultService?: string;
  compact?: boolean;
  onSuccess?: () => void;
}) {
  const today = new Date().toISOString().split('T')[0];

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    service: defaultService || SERVICE_OPTIONS[0],
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      setValues((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = values.phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 8 || cleanPhone.length > 15) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.service) {
      next.service = 'Please select a diagnostic service.';
    }
    if (!values.preferredDate) {
      next.preferredDate = 'Please choose a preferred date.';
    } else if (values.preferredDate < today) {
      next.preferredDate = 'Please select today or a future date.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const code = `KD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
    onSuccess?.();
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-[#400406]/15 bg-[#E9F1F7] p-6 sm:p-8 text-[#400406]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#400406] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-medium text-[#6A3537] tabular-nums">
              Enquiry Reference · {submittedRef}
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight">
              Appointment Enquiry Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#400406]/85">
              Thank you, {values.fullName}. Our appointment coordinators have received your enquiry
              for <span className="font-semibold">{values.service}</span> on{' '}
              <span className="font-semibold tabular-nums">{values.preferredDate}</span> and will
              contact you at <span className="font-semibold">{values.phone}</span> to confirm slot
              availability and any test preparation steps.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setValues({
                    fullName: '',
                    phone: '',
                    email: '',
                    service: defaultService || SERVICE_OPTIONS[0],
                    preferredDate: '',
                    message: '',
                  });
                }}
                className="px-4 py-2.5 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold hover:bg-[#290204] transition-colors whitespace-nowrap"
              >
                Submit Another Enquiry
              </button>
              <a
                href={CENTRE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#400406]/25 text-sm font-medium text-[#400406] hover:bg-white transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                Call Reception
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={compact ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label htmlFor="booking-name" className="block text-sm font-medium text-[#400406] mb-1.5">
            Full Name <span className="text-[#BA8C74]">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406] placeholder:text-[#400406]/40 focus:border-[#400406]"
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8B1E24]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-phone" className="block text-sm font-medium text-[#400406] mb-1.5">
            Phone Number <span className="text-[#BA8C74]">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="+91 98000 00000"
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406] placeholder:text-[#400406]/40 focus:border-[#400406]"
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8B1E24]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className={compact ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label htmlFor="booking-email" className="block text-sm font-medium text-[#400406] mb-1.5">
            Email Address <span className="text-[#BA8C74]">*</span>
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406] placeholder:text-[#400406]/40 focus:border-[#400406]"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8B1E24]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-date" className="block text-sm font-medium text-[#400406] mb-1.5">
            Preferred Appointment Date <span className="text-[#BA8C74]">*</span>
          </label>
          <input
            id="booking-date"
            type="date"
            min={today}
            value={values.preferredDate}
            onChange={(e) => setValues({ ...values, preferredDate: e.target.value })}
            aria-invalid={Boolean(errors.preferredDate)}
            className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406] tabular-nums focus:border-[#400406]"
          />
          {errors.preferredDate && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8B1E24]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.preferredDate}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="booking-service" className="block text-sm font-medium text-[#400406] mb-1.5">
          Select Diagnostic Service <span className="text-[#BA8C74]">*</span>
        </label>
        <select
          id="booking-service"
          value={values.service}
          onChange={(e) => setValues({ ...values, service: e.target.value })}
          className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406] focus:border-[#400406]"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="booking-message" className="block text-sm font-medium text-[#400406] mb-1.5">
          Message (Optional)
        </label>
        <textarea
          id="booking-message"
          rows={3}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder="Preferred time window (morning/afternoon) or general scheduling question"
          className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406] placeholder:text-[#400406]/40 focus:border-[#400406]"
        />
        <p className="mt-1.5 text-xs text-[#6A3537]">
          Privacy notice: Please share only scheduling preferences here—do not include sensitive
          medical history or confidential clinical documents in this web form.
        </p>
      </div>

      <div className="pt-1 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="px-6 py-3 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors whitespace-nowrap"
        >
          Submit Appointment Enquiry
        </button>
        <a
          href={CENTRE_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-[#400406]/20 text-sm font-medium text-[#400406] hover:bg-[#E9F1F7] transition-colors whitespace-nowrap"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          WhatsApp Enquiry
        </a>
      </div>
    </form>
  );
}

export function AppointmentModal({
  open,
  defaultService,
  onClose,
}: {
  open: boolean;
  defaultService?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#290204]/70 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#F6FAFC] border border-[#400406]/15 p-6 sm:p-8 shadow-2xl my-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#400406]/10">
          <div>
            <p className="text-xs font-medium text-[#6A3537]">
              Appointment Coordination · Kora Diagnostics
            </p>
            <h2 id="booking-modal-title" className="mt-1 text-2xl font-bold tracking-tight text-[#400406]">
              Book an Appointment Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment form"
            className="p-2 rounded-lg text-[#400406] hover:bg-[#E9F1F7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6">
          <AppointmentEnquiryForm defaultService={defaultService} />
        </div>
      </div>
    </div>
  );
}

export function PatientFeedbackModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [serviceUsed, setServiceUsed] = useState('Blood Laboratory Services');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !note.trim()) {
      setError('Please enter your name or initials and a brief note about your visit.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#290204]/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#F6FAFC] border border-[#400406]/15 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#400406]/10">
          <div>
            <p className="text-xs font-medium text-[#6A3537]">Verified Patient Experience</p>
            <h2 id="feedback-modal-title" className="mt-1 text-xl font-bold text-[#400406]">
              Share Your Visit Feedback
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feedback form"
            className="p-2 rounded-lg text-[#400406] hover:bg-[#E9F1F7]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl bg-[#E9F1F7] p-5 text-[#400406]">
            <p className="font-semibold">Thank you for sharing your experience.</p>
            <p className="mt-2 text-sm text-[#400406]/80 leading-relaxed">
              Your feedback has been logged for our patient-care review team. Published reflections
              appear on our website only after verification and explicit written consent.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setNote('');
                setConsent(false);
                onClose();
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#400406] text-[#E5F77D] text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="fb-name" className="block text-sm font-medium text-[#400406] mb-1.5">
                Name or Initials
              </label>
              <input
                id="fb-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., A. Nair"
                className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406]"
              />
            </div>

            <div>
              <label htmlFor="fb-service" className="block text-sm font-medium text-[#400406] mb-1.5">
                Service Visited
              </label>
              <select
                id="fb-service"
                value={serviceUsed}
                onChange={(e) => setServiceUsed(e.target.value)}
                className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406]"
              >
                {SERVICE_OPTIONS.slice(0, 7).map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="fb-note" className="block text-sm font-medium text-[#400406] mb-1.5">
                Your Experience
              </label>
              <textarea
                id="fb-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share how your appointment scheduling, waiting experience, or testing visit went"
                className="w-full rounded-lg border border-[#400406]/20 bg-white px-3.5 py-2.5 text-sm text-[#400406]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#6A3537] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded border-[#400406]/30 accent-[#400406]"
              />
              <span>
                I permit Kora Diagnostics to contact me if they wish to verify and publish my
                initials and feedback. (Optional — you may also submit privately.)
              </span>
            </label>

            {error && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#8B1E24]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {error}
              </p>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#BDBF09] text-[#400406] text-sm font-bold hover:bg-[#A6A806] transition-colors"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
