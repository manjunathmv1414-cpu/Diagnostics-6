import React, { useState, useEffect } from 'react';
import {
  Activity,
  CalendarCheck,
  ClipboardCheck,
  Compass,
  Droplets,
  FileCheck2,
  HeartPulse,
  Hospital,
  ScanLine,
  Stethoscope,
  TestTube2,
  Waves,
} from 'lucide-react';
import type { ServiceId } from '../data/diagnosticsData';

import heroClinicianImg from '../assets/images/hero_diagnostic_clinician_1796483237649.jpg';
import patientConsultationImg from '../assets/images/patient_consultation_care_1796483238391.jpg';
import bloodLabImg from '../assets/images/service_blood_lab_1796483238482.jpg';
import bloodTubesImg from '../assets/images/blood_lab_tubes_detail_1796483238991.jpg';
import ultrasoundImg from '../assets/images/service_ultrasound_suite_1796483239757.jpg';
import xrayImg from '../assets/images/service_xray_imaging_1796483241192.jpg';
import ecgCardiacImg from '../assets/images/service_ecg_cardiac_1796483241212.jpg';
import tmtStressImg from '../assets/images/service_tmt_stress_1796483241766.jpg';
import facilityLoungeImg from '../assets/images/facility_reception_lounge_1796483242619.jpg';

export function KoraLogoMark({
  inverted = false,
  className = '',
}: {
  inverted?: boolean;
  className?: string;
}) {
  const strokeMain = inverted ? '#E5F77D' : '#400406';
  const accent = inverted ? '#BDBF09' : '#BDBF09';
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="8"
        stroke={strokeMain}
        strokeWidth="1.75"
      />
      <path
        d="M7 17H11.2L13.5 10.5L16.8 21.5L19.6 14.5L21.4 17H25"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AnimatedEcgWaveform({
  color = '#BDBF09',
  secondaryColor = 'rgba(229, 247, 125, 0.25)',
  className = 'w-full h-14',
}: {
  color?: string;
  secondaryColor?: string;
  className?: string;
}) {
  const pathData =
    'M0 36 H92 L106 36 L116 26 L124 36 L142 36 L150 44 L162 8 L174 56 L184 30 L192 36 H276 L290 36 L300 28 L308 36 L326 36 L334 44 L346 10 L358 54 L368 31 L376 36 H468 L482 36 L492 27 L500 36 L518 36 L526 43 L538 12 L550 53 L560 30 L568 36 H680';
  return (
    <svg
      viewBox="0 0 680 64"
      fill="none"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={pathData}
        stroke={secondaryColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={pathData}
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-ecg-trace"
      />
    </svg>
  );
}

export function ServiceIcon({
  id,
  className = 'w-5 h-5',
}: {
  id: ServiceId;
  className?: string;
}) {
  switch (id) {
    case 'blood-labs':
      return <TestTube2 className={className} strokeWidth={1.65} />;
    case 'ultrasound':
      return <Waves className={className} strokeWidth={1.65} />;
    case 'x-ray':
      return <ScanLine className={className} strokeWidth={1.65} />;
    case 'ecg':
      return <Activity className={className} strokeWidth={1.65} />;
    case 'tmt':
      return <HeartPulse className={className} strokeWidth={1.65} />;
    case 'health-packages':
      return <ClipboardCheck className={className} strokeWidth={1.65} />;
    case 'departments-consultation':
      return <Stethoscope className={className} strokeWidth={1.65} />;
    default:
      return <Compass className={className} strokeWidth={1.65} />;
  }
}

export function JourneyIcon({
  index,
  className = 'w-5 h-5',
}: {
  index: number;
  className?: string;
}) {
  switch (index) {
    case 0:
      return <Compass className={className} strokeWidth={1.65} />;
    case 1:
      return <CalendarCheck className={className} strokeWidth={1.65} />;
    case 2:
      return <Hospital className={className} strokeWidth={1.65} />;
    case 3:
      return <Droplets className={className} strokeWidth={1.65} />;
    default:
      return <FileCheck2 className={className} strokeWidth={1.65} />;
  }
}

export type ClinicalVisualVariant =
  | 'hero'
  | 'consultation'
  | 'blood'
  | 'blood-tubes'
  | 'ultrasound'
  | 'xray'
  | 'ecg'
  | 'tmt'
  | 'cardiac'
  | 'facility'
  | 'packages';

const PHOTO_ASSETS: Record<
  ClinicalVisualVariant,
  { src: string; alt: string; objectPosition?: string }
> = {
  hero: {
    src: heroClinicianImg,
    alt: 'Diagnostic specialist reviewing medical scans at a modern clinical workstation',
    objectPosition: 'object-center',
  },
  consultation: {
    src: patientConsultationImg,
    alt: 'Clinician consulting attentively with a patient in a sunlit diagnostic consultation room',
    objectPosition: 'object-center',
  },
  blood: {
    src: bloodLabImg,
    alt: 'Laboratory specialist preparing blood diagnostic samples at a modern automated bench',
    objectPosition: 'object-center',
  },
  'blood-tubes': {
    src: bloodTubesImg,
    alt: 'Sterile glass clinical specimen tubes arranged in a brushed aluminum laboratory rack',
    objectPosition: 'object-center',
  },
  ultrasound: {
    src: ultrasoundImg,
    alt: 'Diagnostic sonographer performing a calm ultrasound examination in a contemporary imaging suite',
    objectPosition: 'object-center',
  },
  xray: {
    src: xrayImg,
    alt: 'Modern digital X-ray radiography suite with overhead imaging unit and examination table',
    objectPosition: 'object-center',
  },
  ecg: {
    src: ecgCardiacImg,
    alt: 'Cardiac specialist reviewing a 12-lead resting electrocardiogram trace on a clinical monitor',
    objectPosition: 'object-center',
  },
  cardiac: {
    src: ecgCardiacImg,
    alt: 'Cardiac diagnostics specialist evaluating electrocardiogram rhythms in a sunlit cardiology suite',
    objectPosition: 'object-center',
  },
  tmt: {
    src: tmtStressImg,
    alt: 'Contemporary treadmill stress testing room with medical diagnostic treadmill and cardiac telemetry console',
    objectPosition: 'object-center',
  },
  facility: {
    src: facilityLoungeImg,
    alt: 'Calm contemporary diagnostics centre reception desk and sunlit patient waiting lounge',
    objectPosition: 'object-center',
  },
  packages: {
    src: patientConsultationImg,
    alt: 'Preventive health check consultation in a modern diagnostics centre',
    objectPosition: 'object-top',
  },
};

export function ClinicalArtwork({
  variant,
  caption,
  className = 'w-full h-full min-h-[280px]',
  showCaption = true,
  roundedClass = 'rounded-2xl',
}: {
  variant: ClinicalVisualVariant;
  caption?: string;
  className?: string;
  showCaption?: boolean;
  roundedClass?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const photo = PHOTO_ASSETS[variant];

  useEffect(() => {
    setImgFailed(false);
  }, [variant]);

  return (
    <div
      className={`relative overflow-hidden select-none bg-[#E9F1F7] ${roundedClass} ${className}`}
    >
      {!imgFailed && photo ? (
        <img
          src={photo.src}
          alt={caption || photo.alt}
          referrerPolicy="no-referrer"
          loading={variant === 'hero' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'}`}
        />
      ) : (
        <div
          className="w-full h-full"
          role="img"
          aria-label={caption || photo.alt}
        >
          {variant === 'hero' && <HeroDiagnosticScene />}
          {variant === 'consultation' && <ConsultationScene />}
          {variant === 'blood' && <BloodLabScene />}
          {variant === 'blood-tubes' && <SpecimenTubesScene />}
          {variant === 'ultrasound' && <UltrasoundScene />}
          {variant === 'xray' && <XrayScene />}
          {(variant === 'ecg' || variant === 'cardiac') && <EcgCardiacScene />}
          {variant === 'tmt' && <TmtStressScene />}
          {variant === 'facility' && <FacilityLoungeScene />}
          {variant === 'packages' && <HealthPackagesScene />}
        </div>
      )}

      {variant === 'xray' && !imgFailed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-8 h-12 bg-gradient-to-b from-transparent via-[#E5F77D]/25 to-transparent animate-scan-sweep"
        />
      )}

      {showCaption && caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#290204]/85 via-[#290204]/45 to-transparent px-4 py-3 text-xs text-[#E9F1F7]/95">
          {caption}
        </div>
      )}
    </div>
  );
}

function HeroDiagnosticScene() {
  return (
    <div className="relative h-full w-full bg-[#DCE8F2]">
      <svg
        viewBox="0 0 720 560"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroWall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EFF5FA" />
            <stop offset="60%" stopColor="#DCE8F2" />
            <stop offset="100%" stopColor="#C9DCEA" />
          </linearGradient>
          <linearGradient id="screenDark" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#400406" />
            <stop offset="100%" stopColor="#260203" />
          </linearGradient>
          <linearGradient id="deskWarm" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DFC7B9" />
            <stop offset="55%" stopColor="#BA8C74" />
            <stop offset="100%" stopColor="#A2745D" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="22%" cy="18%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="720" height="560" fill="url(#heroWall)" />
        <rect width="720" height="560" fill="url(#sunGlow)" />

        {/* Architectural daylight window & vertical slats */}
        <rect x="44" y="34" width="210" height="310" rx="14" fill="#F8FBFD" stroke="#BA8C74" strokeOpacity="0.28" strokeWidth="1.5" />
        <line x1="114" y1="34" x2="114" y2="344" stroke="#C7D8E5" strokeWidth="2" />
        <line x1="184" y1="34" x2="184" y2="344" stroke="#C7D8E5" strokeWidth="2" />
        <line x1="44" y1="190" x2="254" y2="190" stroke="#C7D8E5" strokeWidth="1.5" />

        {/* Soft lime architectural arch behind workstation */}
        <path d="M320 520 V170 C320 92 384 36 462 36 H666 V520 Z" fill="#E5F77D" fillOpacity="0.34" />
        <circle cx="578" cy="116" r="64" fill="none" stroke="#BDBF09" strokeWidth="1.5" strokeDasharray="5 6" />
        <circle cx="578" cy="116" r="40" fill="none" stroke="#400406" strokeOpacity="0.18" strokeWidth="1" />

        {/* High-resolution clinical diagnostic console */}
        <rect x="276" y="136" width="356" height="232" rx="18" fill="url(#screenDark)" />
        <rect x="292" y="152" width="324" height="198" rx="10" fill="#2D0406" stroke="#E5F77D" strokeOpacity="0.25" />

        {/* Console diagnostic grid & scan rings */}
        <g stroke="#E9F1F7" strokeOpacity="0.1" strokeWidth="1">
          <line x1="340" y1="152" x2="340" y2="350" />
          <line x1="395" y1="152" x2="395" y2="350" />
          <line x1="450" y1="152" x2="450" y2="350" />
          <line x1="505" y1="152" x2="505" y2="350" />
          <line x1="560" y1="152" x2="560" y2="350" />
          <line x1="292" y1="202" x2="616" y2="202" />
          <line x1="292" y1="252" x2="616" y2="252" />
          <line x1="292" y1="302" x2="616" y2="302" />
        </g>

        {/* Cross-sectional anatomical scan graphic on monitor */}
        <circle cx="386" cy="248" r="62" fill="none" stroke="#E9F1F7" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="386" cy="248" r="44" fill="none" stroke="#E5F77D" strokeOpacity="0.65" strokeWidth="1.5" />
        <ellipse cx="386" cy="248" rx="26" ry="38" fill="#E9F1F7" fillOpacity="0.14" stroke="#E9F1F7" strokeWidth="1.2" />
        <line x1="324" y1="248" x2="448" y2="248" stroke="#BDBF09" strokeWidth="1.2" strokeDasharray="3 4" />
        <line x1="386" y1="186" x2="386" y2="310" stroke="#BDBF09" strokeWidth="1.2" strokeDasharray="3 4" />

        {/* Cardiac & lab telemetry curves on monitor right */}
        <path
          d="M474 210 H500 L508 192 L516 226 L526 178 L536 224 L544 210 H594"
          stroke="#E5F77D"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="474" y="250" width="118" height="8" rx="4" fill="#E9F1F7" fillOpacity="0.2" />
        <rect x="474" y="250" width="84" height="8" rx="4" fill="#BDBF09" />
        <rect x="474" y="272" width="118" height="8" rx="4" fill="#E9F1F7" fillOpacity="0.2" />
        <rect x="474" y="272" width="96" height="8" rx="4" fill="#BA8C74" />
        <rect x="474" y="294" width="118" height="8" rx="4" fill="#E9F1F7" fillOpacity="0.2" />
        <rect x="474" y="294" width="66" height="8" rx="4" fill="#E5F77D" />

        {/* Stand & warm travertine clinical workstation desk */}
        <rect x="434" y="368" width="40" height="48" fill="#400406" />
        <rect x="386" y="410" width="136" height="12" rx="6" fill="#400406" />
        <path d="M0 422 H720 V560 H0 Z" fill="url(#deskWarm)" />
        <rect x="0" y="422" width="720" height="8" fill="#F2E2D8" fillOpacity="0.65" />

        {/* Clinical glassware & clipboard detail on left */}
        <rect x="74" y="340" width="124" height="82" rx="10" fill="#FFFFFF" stroke="#400406" strokeOpacity="0.14" />
        <rect x="92" y="360" width="62" height="7" rx="3.5" fill="#400406" fillOpacity="0.7" />
        <rect x="92" y="376" width="88" height="5" rx="2.5" fill="#BA8C74" fillOpacity="0.55" />
        <rect x="92" y="389" width="74" height="5" rx="2.5" fill="#BA8C74" fillOpacity="0.4" />
        <circle cx="176" cy="364" r="7" fill="#BDBF09" />
      </svg>
    </div>
  );
}

function ConsultationScene() {
  return (
    <div className="relative h-full w-full bg-[#400406]">
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="consultGlow" cx="30%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#5D0D10" />
            <stop offset="100%" stopColor="#310305" />
          </radialGradient>
        </defs>
        <rect width="420" height="420" fill="url(#consultGlow)" />
        <circle cx="210" cy="210" r="168" fill="none" stroke="#E5F77D" strokeOpacity="0.24" strokeWidth="1.2" />
        <circle cx="210" cy="210" r="126" fill="none" stroke="#BA8C74" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />

        {/* Minimalist consultation desk & acoustic comfort arcs */}
        <path d="M88 292 C142 252 278 252 332 292" stroke="#E5F77D" strokeWidth="1.8" fill="none" strokeOpacity="0.8" />
        <path d="M120 318 H300" stroke="#BA8C74" strokeWidth="2.5" strokeLinecap="round" />

        {/* Stylized editorial figures in calm conversation */}
        <circle cx="148" cy="176" r="24" fill="#E9F1F7" fillOpacity="0.92" />
        <path d="M108 266 C108 228 126 208 148 208 C170 208 188 228 188 266" fill="#E9F1F7" fillOpacity="0.88" />
        {/* Stethoscope subtle line */}
        <path d="M138 214 C138 236 158 236 158 214" stroke="#BDBF09" strokeWidth="2.4" fill="none" />
        <circle cx="148" cy="242" r="4" fill="#BDBF09" />

        <circle cx="272" cy="176" r="24" fill="#BA8C74" />
        <path d="M232 266 C232 228 250 208 272 208 C294 208 312 228 312 266" fill="#BA8C74" fillOpacity="0.9" />

        {/* Shared diagnostic report folder between them */}
        <rect x="184" y="256" width="52" height="34" rx="5" fill="#E5F77D" />
        <line x1="194" y1="268" x2="226" y2="268" stroke="#400406" strokeWidth="2" />
        <line x1="194" y1="278" x2="218" y2="278" stroke="#400406" strokeWidth="2" strokeOpacity="0.6" />
      </svg>
    </div>
  );
}

function BloodLabScene() {
  return (
    <div className="relative h-full w-full bg-[#2E0305]">
      <svg
        viewBox="0 0 720 520"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="labBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4F090B" />
            <stop offset="55%" stopColor="#340406" />
            <stop offset="100%" stopColor="#220203" />
          </linearGradient>
          <linearGradient id="glassTube" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#E9F1F7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        <rect width="720" height="520" fill="url(#labBg)" />

        {/* Subtle molecular lattice geometry */}
        <g stroke="#E5F77D" strokeOpacity="0.22" strokeWidth="1.2">
          <polygon points="118,86 154,107 154,149 118,170 82,149 82,107" fill="none" />
          <polygon points="190,128 226,149 226,191 190,212 154,191 154,149" fill="none" />
          <polygon points="592,74 628,95 628,137 592,158 556,137 556,95" fill="none" />
          <line x1="226" y1="149" x2="278" y2="118" />
        </g>
        <circle cx="154" cy="149" r="5" fill="#BDBF09" />
        <circle cx="226" cy="149" r="4" fill="#E5F77D" />
        <circle cx="592" cy="158" r="5" fill="#BA8C74" />

        {/* Laboratory bench horizon */}
        <rect x="0" y="388" width="720" height="132" fill="#E9F1F7" fillOpacity="0.1" />
        <line x1="0" y1="388" x2="720" y2="388" stroke="#E5F77D" strokeOpacity="0.3" strokeWidth="1.5" />

        {/* Precision brushed specimen rack */}
        <rect x="132" y="308" width="456" height="18" rx="6" fill="#E9F1F7" fillOpacity="0.88" />
        <rect x="132" y="378" width="456" height="22" rx="6" fill="#E9F1F7" fillOpacity="0.72" />
        <rect x="150" y="318" width="10" height="68" fill="#BA8C74" />
        <rect x="560" y="318" width="10" height="68" fill="#BA8C74" />

        {/* Six calibrated clinical specimen tubes */}
        {[
          { x: 190, cap: '#BDBF09', fill: '#BA8C74', level: 112 },
          { x: 256, cap: '#E5F77D', fill: '#9E2A2B', level: 126 },
          { x: 322, cap: '#E9F1F7', fill: '#BA8C74', level: 98 },
          { x: 388, cap: '#BDBF09', fill: '#8B1E24', level: 134 },
          { x: 454, cap: '#E5F77D', fill: '#C99E86', level: 116 },
          { x: 520, cap: '#E9F1F7', fill: '#9E2A2B', level: 108 },
        ].map((tube) => (
          <g key={tube.x}>
            <rect x={tube.x - 16} y={138} width={32} height={24} rx={5} fill={tube.cap} />
            <rect
              x={tube.x - 14}
              y={162}
              width={28}
              height={216}
              rx={14}
              fill="url(#glassTube)"
              stroke="#E9F1F7"
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />
            <rect
              x={tube.x - 11}
              y={374 - tube.level}
              width={22}
              height={tube.level}
              rx={10}
              fill={tube.fill}
              fillOpacity="0.85"
            />
            {/* Calibration marks */}
            <line x1={tube.x + 2} y1={210} x2={tube.x + 11} y2={210} stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" />
            <line x1={tube.x + 2} y1={240} x2={tube.x + 11} y2={240} stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" />
            <line x1={tube.x + 2} y1={270} x2={tube.x + 11} y2={270} stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function SpecimenTubesScene() {
  return (
    <div className="relative h-full w-full bg-[#E9F1F7]">
      <svg
        viewBox="0 0 360 360"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="360" height="360" fill="#E9F1F7" />
        <circle cx="180" cy="180" r="142" fill="#FFFFFF" stroke="#BA8C74" strokeOpacity="0.3" />
        <circle cx="180" cy="180" r="110" fill="none" stroke="#BDBF09" strokeWidth="1.4" strokeDasharray="5 5" />
        {/* Precision pipette droplet & concentric rings */}
        <path d="M180 76 C180 76 132 146 132 188 C132 215 153 236 180 236 C207 236 228 215 228 188 C228 146 180 76 180 76 Z" fill="#400406" />
        <path d="M162 192 C162 174 172 152 180 132" stroke="#E5F77D" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="180" cy="196" r="14" fill="#BDBF09" />
        <line x1="88" y1="274" x2="272" y2="274" stroke="#400406" strokeOpacity="0.25" strokeWidth="1.5" />
        {[108, 144, 180, 216, 252].map((x) => (
          <line key={x} x1={x} y1="266" x2={x} y2="282" stroke="#400406" strokeOpacity="0.35" strokeWidth="1.5" />
        ))}
      </svg>
    </div>
  );
}

function UltrasoundScene() {
  return (
    <div className="relative h-full w-full bg-[#DCE9F4]">
      <svg
        viewBox="0 0 720 520"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="usBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EFF6FB" />
            <stop offset="100%" stopColor="#D3E4F0" />
          </linearGradient>
          <radialGradient id="sonarCone" cx="50%" cy="18%" r="76%">
            <stop offset="0%" stopColor="#E5F77D" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#E9F1F7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#400406" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="720" height="520" fill="url(#usBg)" />

        {/* Architectural suite curve */}
        <path d="M0 390 Q360 330 720 390 V520 H0 Z" fill="#BA8C74" fillOpacity="0.22" />

        {/* Ultrasound diagnostic display frame */}
        <rect x="112" y="64" width="496" height="332" rx="22" fill="#400406" />
        <rect x="132" y="84" width="456" height="292" rx="14" fill="#290204" />

        {/* Fan-shaped diagnostic ultrasound acoustic cone */}
        <path d="M360 112 L528 328 A260 260 0 0 1 192 328 Z" fill="url(#sonarCone)" stroke="#E5F77D" strokeOpacity="0.4" strokeWidth="1.2" />

        {/* Concentric acoustic arcs */}
        {[95, 145, 195, 240].map((r) => (
          <path
            key={r}
            d={`M ${360 - r * 0.62} ${112 + r * 0.78} A ${r} ${r} 0 0 0 ${360 + r * 0.62} ${112 + r * 0.78}`}
            fill="none"
            stroke="#E9F1F7"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
        ))}

        {/* Soft tissue organic anatomical contours inside scan */}
        <ellipse cx="352" cy="244" rx="58" ry="34" fill="#E9F1F7" fillOpacity="0.18" stroke="#E5F77D" strokeWidth="1.4" />
        <ellipse cx="378" cy="248" rx="26" ry="18" fill="#BDBF09" fillOpacity="0.28" stroke="#E9F1F7" strokeOpacity="0.7" />

        {/* Calibration depth ruler on right side of display */}
        <g stroke="#E9F1F7" strokeOpacity="0.45" strokeWidth="1.2">
          <line x1="554" y1="120" x2="554" y2="334" />
          {[120, 155, 190, 225, 260, 295, 330].map((y) => (
            <line key={y} x1="544" y1={y} x2="554" y2={y} />
          ))}
        </g>

        {/* Transducer probe silhouette below console */}
        <rect x="338" y="408" width="44" height="58" rx="16" fill="#400406" />
        <rect x="348" y="424" width="24" height="8" rx="4" fill="#BDBF09" />
      </svg>
    </div>
  );
}

function XrayScene() {
  return (
    <div className="relative h-full w-full bg-[#240304] overflow-hidden">
      <svg
        viewBox="0 0 600 520"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="xrayField" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B0608" />
            <stop offset="100%" stopColor="#1E0203" />
          </linearGradient>
        </defs>
        <rect width="600" height="520" fill="url(#xrayField)" />

        {/* Radiographic precision measurement grid */}
        <g stroke="#E9F1F7" strokeOpacity="0.1" strokeWidth="1">
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`x-${x}`} x1={x} y1="30" x2={x} y2="490" />
          ))}
          {[70, 140, 210, 280, 350, 420].map((y) => (
            <line key={`y-${y}`} x1="30" y1={y} x2="570" y2={y} />
          ))}
        </g>

        {/* Radiographic collimator frame corners */}
        <g stroke="#E5F77D" strokeWidth="2.2" fill="none">
          <path d="M96 116 V74 H138" />
          <path d="M504 116 V74 H462" />
          <path d="M96 404 V446 H138" />
          <path d="M504 404 V446 H462" />
        </g>

        {/* Minimalist anatomical thoracic / ribcage line study */}
        <line x1="300" y1="102" x2="300" y2="412" stroke="#E9F1F7" strokeWidth="6" strokeOpacity="0.65" strokeLinecap="round" />
        {[148, 186, 224, 262, 300, 338].map((y, idx) => {
          const span = 128 - Math.abs(idx - 2.3) * 18;
          return (
            <g key={y} stroke="#E9F1F7" strokeOpacity={0.55 - idx * 0.04} strokeWidth="2.4" fill="none">
              <path d={`M300 ${y} C${300 - span * 0.6} ${y - 16} ${300 - span} ${y + 10} ${300 - span * 0.72} ${y + 28}`} />
              <path d={`M300 ${y} C${300 + span * 0.6} ${y - 16} ${300 + span} ${y + 10} ${300 + span * 0.72} ${y + 28}`} />
            </g>
          );
        })}

        {/* Central alignment crosshair */}
        <circle cx="300" cy="256" r="54" fill="none" stroke="#BDBF09" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1="232" y1="256" x2="368" y2="256" stroke="#BDBF09" strokeOpacity="0.65" strokeWidth="1" />
      </svg>

      {/* Subtle scanning sweep line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-12 h-14 bg-gradient-to-b from-transparent via-[#E5F77D]/25 to-transparent animate-scan-sweep"
      />
    </div>
  );
}

function EcgCardiacScene() {
  return (
    <div className="relative h-full w-full bg-[#400406]">
      <svg
        viewBox="0 0 680 460"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="680" height="460" fill="#400406" />

        {/* Subtle millimeter ECG paper grid */}
        <g stroke="#E9F1F7" strokeOpacity="0.09" strokeWidth="1">
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`vx-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="460" />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`hy-${i}`} x1="0" y1={i * 40} x2="680" y2={i * 40} />
          ))}
        </g>

        {/* Three multi-lead cardiac traces */}
        <path
          d="M0 130 H120 L132 130 L142 118 L152 130 L170 130 L178 140 L190 94 L202 154 L212 122 L222 130 H390 L402 130 L412 118 L422 130 L440 130 L448 140 L460 94 L472 154 L482 122 L492 130 H680"
          stroke="#E9F1F7"
          strokeOpacity="0.45"
          strokeWidth="1.8"
          fill="none"
        />
        <path
          d="M0 242 H100 L114 242 L126 226 L136 242 L156 242 L166 254 L182 178 L198 286 L210 230 L220 242 H372 L386 242 L398 226 L408 242 L428 242 L438 254 L454 178 L470 286 L482 230 L492 242 H680"
          stroke="#E5F77D"
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg-trace"
        />
        <path
          d="M0 356 H140 L152 356 L160 346 L168 356 L186 356 L194 364 L204 330 L214 374 L224 350 L232 356 H430 L442 356 L450 346 L458 356 L476 356 L484 364 L494 330 L504 374 L514 350 L522 356 H680"
          stroke="#BA8C74"
          strokeOpacity="0.7"
          strokeWidth="1.8"
          fill="none"
        />

        {/* Subtle circular heart-rhythm medallion */}
        <circle cx="566" cy="112" r="56" fill="#2A0203" stroke="#BDBF09" strokeWidth="1.5" />
        <circle cx="566" cy="112" r="38" fill="none" stroke="#E5F77D" strokeOpacity="0.35" strokeDasharray="3 4" />
        <path
          d="M540 112 H552 L558 96 L566 128 L574 104 L580 112 H592"
          stroke="#E5F77D"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function TmtStressScene() {
  return (
    <div className="relative h-full w-full bg-[#E9F1F7]">
      <svg
        viewBox="0 0 680 460"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="680" height="460" fill="#E9F1F7" />
        <path d="M0 330 L680 185 V460 H0 Z" fill="#E5F77D" fillOpacity="0.45" />
        <path d="M0 370 L680 250 V460 H0 Z" fill="#400406" fillOpacity="0.07" />

        {/* Graded stress stages bar visualization */}
        {[
          { x: 96, h: 72, fill: '#BA8C74' },
          { x: 186, h: 112, fill: '#BA8C74' },
          { x: 276, h: 154, fill: '#BDBF09' },
          { x: 366, h: 196, fill: '#400406' },
          { x: 456, h: 138, fill: '#BDBF09' },
          { x: 546, h: 86, fill: '#BA8C74' },
        ].map((stage, idx) => (
          <g key={stage.x}>
            <rect
              x={stage.x}
              y={356 - stage.h}
              width="52"
              height={stage.h}
              rx="10"
              fill={stage.fill}
              fillOpacity={idx === 3 ? 0.92 : 0.78}
            />
            <line
              x1={stage.x}
              y1="376"
              x2={stage.x + 52}
              y2="376"
              stroke="#400406"
              strokeOpacity="0.3"
              strokeWidth="2"
            />
          </g>
        ))}

        {/* Incline angle reference line & live telemetry curve */}
        <path
          d="M84 268 Q210 218 392 128 T604 234"
          fill="none"
          stroke="#400406"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="392" cy="128" r="8" fill="#BDBF09" stroke="#400406" strokeWidth="2.5" />
        <circle cx="212" cy="212" r="5" fill="#400406" />
        <circle cx="572" cy="222" r="5" fill="#400406" />
      </svg>
    </div>
  );
}

function FacilityLoungeScene() {
  return (
    <div className="relative h-full w-full bg-[#E9F1F7]">
      <svg
        viewBox="0 0 1080 540"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="atriumWall" x1="0" y1="0" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#F5F9FC" />
            <stop offset="60%" stopColor="#E5EFF6" />
            <stop offset="100%" stopColor="#D6E4EE" />
          </linearGradient>
          <linearGradient id="travertine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DFC7B9" />
            <stop offset="100%" stopColor="#BA8C74" />
          </linearGradient>
        </defs>
        <rect width="1080" height="540" fill="url(#atriumWall)" />

        {/* Tall architectural courtyard windows */}
        <rect x="520" y="42" width="490" height="330" rx="16" fill="#FFFFFF" stroke="#BA8C74" strokeOpacity="0.28" />
        {[642, 765, 888].map((x) => (
          <line key={x} x1={x} y1="42" x2={x} y2="372" stroke="#D3E2ED" strokeWidth="3" />
        ))}
        {/* Soft exterior foliage silhouette */}
        <circle cx="680" cy="240" r="78" fill="#E5F77D" fillOpacity="0.42" />
        <circle cx="770" cy="210" r="96" fill="#BDBF09" fillOpacity="0.24" />
        <circle cx="890" cy="252" r="72" fill="#E5F77D" fillOpacity="0.35" />

        {/* Architectural ceiling timber beams */}
        {[90, 220, 350, 480].map((x) => (
          <rect key={x} x={x} y="0" width="24" height="72" fill="#BA8C74" fillOpacity="0.35" />
        ))}

        {/* Floor plane */}
        <rect x="0" y="372" width="1080" height="168" fill="#E2EAF0" />
        <line x1="0" y1="372" x2="1080" y2="372" stroke="#BA8C74" strokeOpacity="0.35" strokeWidth="2" />

        {/* Sculpted warm taupe travertine reception desk */}
        <path d="M74 318 H418 L442 424 H50 Z" fill="url(#travertine)" />
        <rect x="92" y="302" width="308" height="18" rx="6" fill="#400406" />
        <rect x="136" y="356" width="142" height="6" rx="3" fill="#E5F77D" />

        {/* Minimalist lounge seating benches */}
        <rect x="556" y="352" width="196" height="44" rx="12" fill="#400406" />
        <rect x="572" y="396" width="12" height="38" fill="#BA8C74" />
        <rect x="724" y="396" width="12" height="38" fill="#BA8C74" />

        <rect x="794" y="352" width="196" height="44" rx="12" fill="#FFFFFF" stroke="#400406" strokeOpacity="0.2" />
        <rect x="810" y="396" width="12" height="38" fill="#BA8C74" />
        <rect x="962" y="396" width="12" height="38" fill="#BA8C74" />

        {/* Editorial wall artwork */}
        <rect x="120" y="102" width="166" height="148" rx="10" fill="#400406" />
        <circle cx="203" cy="176" r="46" fill="none" stroke="#E5F77D" strokeWidth="2" />
        <path d="M168 176 H188 L195 156 L204 196 L212 168 L218 176 H238" stroke="#BDBF09" strokeWidth="2.2" fill="none" />
      </svg>
    </div>
  );
}

function HealthPackagesScene() {
  return (
    <div className="relative h-full w-full bg-[#400406]">
      <svg
        viewBox="0 0 680 480"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="680" height="480" fill="#400406" />
        <circle cx="340" cy="240" r="196" fill="none" stroke="#E5F77D" strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx="340" cy="240" r="144" fill="none" stroke="#BA8C74" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="5 6" />
        <circle cx="340" cy="240" r="92" fill="#E5F77D" fillOpacity="0.14" stroke="#E5F77D" strokeWidth="1.6" />

        {/* Four coordinated diagnostic pathway nodes */}
        {[
          { cx: 196, cy: 240, label: 'Blood Labs', fill: '#E5F77D' },
          { cx: 340, cy: 96, label: 'Imaging', fill: '#E9F1F7' },
          { cx: 484, cy: 240, label: 'Cardiac', fill: '#BDBF09' },
          { cx: 340, cy: 384, label: 'Consult', fill: '#BA8C74' },
        ].map((node) => (
          <g key={node.label}>
            <line x1="340" y1="240" x2={node.cx} y2={node.cy} stroke="#E9F1F7" strokeOpacity="0.25" strokeWidth="1.5" />
            <circle cx={node.cx} cy={node.cy} r="28" fill="#2A0203" stroke={node.fill} strokeWidth="2.4" />
            <circle cx={node.cx} cy={node.cy} r="9" fill={node.fill} />
          </g>
        ))}

        {/* Central preventative compass mark */}
        <circle cx="340" cy="240" r="36" fill="#BDBF09" />
        <path
          d="M322 240 H331 L336 226 L343 254 L349 234 L353 240 H358"
          stroke="#400406"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
