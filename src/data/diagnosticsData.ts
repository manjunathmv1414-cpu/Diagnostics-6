export type ServiceId =
  | 'blood-labs'
  | 'ultrasound'
  | 'x-ray'
  | 'ecg'
  | 'tmt'
  | 'health-packages'
  | 'departments-consultation';

export interface ServiceDetail {
  id: ServiceId;
  route: string;
  name: string;
  shortName: string;
  indexLabel: string;
  tagline: string;
  shortDescription: string;
  heroHeading: string;
  heroSummary: string;
  procedureOverview: string;
  procedureSteps: { title: string; detail: string }[];
  availableCategories: { title: string; note: string }[];
  preparationNotes: string[];
  appointmentInfo: string;
  faqs: { question: string; answer: string }[];
  relatedIds: ServiceId[];
  visualKey:
    | 'blood'
    | 'ultrasound'
    | 'xray'
    | 'ecg'
    | 'tmt'
    | 'packages'
    | 'consultation';
  motif: 'molecular' | 'sonar' | 'grid' | 'waveform' | 'cadence' | 'compass' | 'editorial';
}

export const CENTRE_CONTACT = {
  brandName: 'Kora Diagnostics',
  phoneDisplay: '+91 80 4128 6400',
  phoneHref: 'tel:+918041286400',
  whatsappHref: 'https://wa.me/918041286400?text=Hello%20Kora%20Diagnostics%2C%20I%20would%20like%20to%20enquire%20about%20a%20diagnostic%20appointment.',
  email: 'appointments@koradiagnostics.example',
  addressLine1: 'No. 42, Indiranagar 100 Feet Road',
  addressLine2: 'Bengaluru, Karnataka 560038',
  mapsUrl: 'https://maps.google.com/?q=Indiranagar+100+Feet+Road+Bengaluru',
  hoursWeekday: 'Monday – Saturday: 7:00 AM – 8:00 PM',
  hoursSunday: 'Sunday: 8:00 AM – 2:00 PM',
  sampleNote: 'Sample collection and imaging appointment slots are confirmed directly by our front-desk coordinators.',
};

export const SERVICES: ServiceDetail[] = [
  {
    id: 'blood-labs',
    route: '/services/blood-labs',
    name: 'Blood Laboratory Services',
    shortName: 'Blood Labs',
    indexLabel: '01',
    tagline: 'Structured specimen handling and clinical laboratory analysis.',
    shortDescription:
      'From routine blood counts and metabolic profiles to endocrine and organ-function screenings, our laboratory team focuses on careful collection, verified labelling, and organised reporting.',
    heroHeading: 'Every Sample Handled With Clinical Precision',
    heroSummary:
      'Our blood laboratory supports routine health checks and clinician-requested investigations through disciplined sample collection, clear patient preparation guidance, and transparent report coordination.',
    procedureOverview:
      'Blood collection is carried out by trained phlebotomy staff in a calm, hygienic collection suite. Each specimen is labelled immediately in your presence and logged into our laboratory workflow for analysis.',
    procedureSteps: [
      {
        title: 'Registration & Verification',
        detail: 'Your clinician requisition or selected test list is confirmed at reception along with fasting status and contact preferences.',
      },
      {
        title: 'Calm Sample Collection',
        detail: 'Single-use sterile collection supplies are used in private, seated collection bays designed for patient comfort.',
      },
      {
        title: 'Labelled Specimen Tracking',
        detail: 'Samples are barcoded immediately and routed to the appropriate laboratory bench for processing.',
      },
      {
        title: 'Report Coordination',
        detail: 'Once verified by the laboratory team, reports are shared through your preferred collection or digital notification channel.',
      },
    ],
    availableCategories: [
      {
        title: 'Routine Haematology',
        note: 'Complete blood count assessments and general cellular profile investigations.',
      },
      {
        title: 'Clinical Biochemistry',
        note: 'Blood glucose, lipid profile, liver function, and renal function panels.',
      },
      {
        title: 'Endocrine & Thyroid Assessments',
        note: 'Hormone and thyroid function profiles requested for routine or specialist review.',
      },
      {
        title: 'Nutritional & Vitamin Profiles',
        note: 'Targeted blood evaluations for common vitamin and mineral markers.',
      },
      {
        title: 'Serology & Routine Pathology',
        note: 'Clinician-advised serology, urine analysis, and routine diagnostic screening.',
      },
    ],
    preparationNotes: [
      'Confirm with our appointment desk whether your requested blood tests require overnight fasting.',
      'Unless advised otherwise, drinking plain water before a blood draw is generally permitted and helps keep you comfortable.',
      'Bring your clinician prescription or prior relevant reports if you have them.',
      'Inform the phlebotomy team about regular medications, supplements, or prior difficulty during blood draws.',
    ],
    appointmentInfo:
      'Morning slots are commonly preferred for fasting tests. Enquire ahead so our team can confirm any test-specific preparation requirements before your visit.',
    faqs: [
      {
        question: 'Do all blood tests require fasting?',
        answer:
          'No. Only specific tests—such as fasting blood sugar or selected lipid assessments—require fasting. Our appointment team will confirm the exact preparation needed when you book.',
      },
      {
        question: 'Should I stop taking my prescribed medicines before a blood test?',
        answer:
          'Never stop prescribed medication without guidance from your treating doctor. Please ask your clinician or inform our reception desk when scheduling.',
      },
      {
        question: 'How will I know when my blood test report is ready?',
        answer:
          'Report availability depends on the specific tests requested. Our desk will share expected reporting guidance at the time of registration and notify you once your report is ready.',
      },
    ],
    relatedIds: ['health-packages', 'ultrasound', 'departments-consultation'],
    visualKey: 'blood',
    motif: 'molecular',
  },
  {
    id: 'ultrasound',
    route: '/services/ultrasound',
    name: 'Ultrasound Services',
    shortName: 'Ultrasound',
    indexLabel: '02',
    tagline: 'Non-invasive diagnostic imaging in a calm, private suite.',
    shortDescription:
      'Real-time diagnostic ultrasound examinations conducted with attentive patient communication, clear preparation steps, and structured radiology reporting.',
    heroHeading: 'Clear Imaging Without Radiation Exposure',
    heroSummary:
      'Diagnostic ultrasound uses high-frequency sound waves to examine soft tissues, abdominal organs, and vascular structures safely and comfortably.',
    procedureOverview:
      'During an ultrasound scan, a water-based conductive gel is applied over the area being examined while a handheld transducer glides gently across the skin to capture live diagnostic images.',
    procedureSteps: [
      {
        title: 'Pre-Scan Readiness Check',
        detail: 'Our staff verifies your referral notes and confirms whether bladder filling or fasting preparation was required for your specific scan.',
      },
      {
        title: 'Private Room Positioning',
        detail: 'You are comfortably positioned in a quiet, temperature-controlled imaging room with full respect for privacy.',
      },
      {
        title: 'Guided Ultrasound Examination',
        detail: 'The imaging specialist explains each movement as sound-wave imagery is captured across the requested clinical region.',
      },
      {
        title: 'Clinical Image Review',
        detail: 'Captured studies are documented into a structured radiology report for you and your referring doctor.',
      },
    ],
    availableCategories: [
      {
        title: 'Abdominal & Pelvic Ultrasound',
        note: 'Assessment of liver, gallbladder, kidneys, pancreas, spleen, and pelvic structures.',
      },
      {
        title: 'Neck, Thyroid & Soft Tissue Scans',
        note: 'Focused high-resolution evaluation of superficial organs and soft tissue areas.',
      },
      {
        title: 'Obstetric & Women’s Diagnostic Scans',
        note: 'Clinician-referred diagnostic ultrasound studies scheduled in accordance with applicable medical regulations.',
      },
      {
        title: 'Doppler Vascular Studies',
        note: 'Assessment of blood flow patterns as requested by your treating physician.',
      },
    ],
    preparationNotes: [
      'Upper abdominal scans often require fasting for several hours prior to your appointment—please confirm exact timing when booking.',
      'Pelvic or kidney-bladder scans may require drinking water beforehand so the bladder is comfortably full.',
      'Wear loose, comfortable two-piece clothing for easier access to the examination area.',
      'Bring your doctor’s referral slip and any previous ultrasound reports for comparison.',
    ],
    appointmentInfo:
      'Ultrasound examinations are scheduled by appointment to minimise waiting time and ensure preparation instructions match your specific scan.',
    faqs: [
      {
        question: 'Is an ultrasound examination painful?',
        answer:
          'Ultrasound is non-invasive and generally comfortable. You may feel gentle pressure from the transducer and coolness from the water-based gel.',
      },
      {
        question: 'Why do some ultrasound scans require a full bladder or fasting?',
        answer:
          'A comfortably full bladder creates a clearer acoustic window for pelvic imaging, while fasting helps reduce bowel gas and keeps the gallbladder clear for abdominal scans.',
      },
      {
        question: 'Do I need a doctor’s prescription for an ultrasound?',
        answer:
          'Please bring your clinician’s referral or prescription. Our front desk will advise on any mandatory documentation required for your specific scan.',
      },
    ],
    relatedIds: ['x-ray', 'blood-labs', 'departments-consultation'],
    visualKey: 'ultrasound',
    motif: 'sonar',
  },
  {
    id: 'x-ray',
    route: '/services/x-ray',
    name: 'X-Ray Services',
    shortName: 'X-Ray',
    indexLabel: '03',
    tagline: 'Focused digital radiography with careful patient positioning.',
    shortDescription:
      'Efficient, calmly guided X-ray examinations supporting chest, orthopaedic, spine, and general clinical evaluations with clear safety protocols.',
    heroHeading: 'Crisp Diagnostic Views, Calmly Guided',
    heroSummary:
      'Digital X-ray imaging provides rapid, detailed views of bone structures, joints, and chest anatomy to assist your clinician in timely assessment.',
    procedureOverview:
      'Our radiography team guides you into the exact standing or lying position needed for your prescribed view. The capture itself takes only moments while you remain briefly still.',
    procedureSteps: [
      {
        title: 'Prescription & Safety Screening',
        detail: 'The radiographer confirms the prescribed anatomical views and checks essential safety considerations, including pregnancy screening where relevant.',
      },
      {
        title: 'Attire & Jewellery Removal',
        detail: 'You will be asked to remove metal objects, watches, or jewellery near the scan area so images remain unobstructed.',
      },
      {
        title: 'Guided Positioning & Capture',
        detail: 'Clear breathing and posture instructions help capture sharp images cleanly on the first pass.',
      },
      {
        title: 'Radiology Reporting',
        detail: 'Images are reviewed and prepared alongside a written diagnostic report for your clinician.',
      },
    ],
    availableCategories: [
      {
        title: 'Chest Radiography',
        note: 'Routine and clinician-referred chest views for respiratory and preventive evaluation.',
      },
      {
        title: 'Musculoskeletal & Joint Views',
        note: 'Focused imaging of limbs, hands, feet, knees, shoulders, and joints.',
      },
      {
        title: 'Spine & Posture Views',
        note: 'Cervical, thoracic, and lumbosacral spine imaging as prescribed by your physician.',
      },
      {
        title: 'General Diagnostic Views',
        note: 'Additional clinician-requested radiographic views confirmed at enquiry.',
      },
    ],
    preparationNotes: [
      'Most routine X-rays do not require fasting or dietary changes.',
      'Wear simple clothing without metallic buttons, zippers, or heavy embroidery around the area being imaged.',
      'Inform the radiographer immediately if you are pregnant or think you might be pregnant.',
      'Carry your doctor’s referral note and previous X-ray films or reports if available.',
    ],
    appointmentInfo:
      'Contact our reception team to confirm slot availability and bring your clinician’s written prescription when visiting.',
    faqs: [
      {
        question: 'What should I bring for an X-Ray?',
        answer:
          'Please bring your doctor’s prescription or referral, a valid ID, and any previous relevant X-ray reports for clinical comparison.',
      },
      {
        question: 'How long does an X-Ray appointment take?',
        answer:
          'The imaging capture itself is brief, though total visit time depends on the number of views requested and patient registration.',
      },
      {
        question: 'Can I have an X-Ray if I might be pregnant?',
        answer:
          'Always inform the radiographer and your referring physician beforehand. Special clinical guidance applies during pregnancy.',
      },
    ],
    relatedIds: ['ultrasound', 'ecg', 'departments-consultation'],
    visualKey: 'xray',
    motif: 'grid',
  },
  {
    id: 'ecg',
    route: '/services/ecg',
    name: 'ECG Services',
    shortName: 'ECG',
    indexLabel: '04',
    tagline: 'Resting electrocardiogram monitoring with attentive care.',
    shortDescription:
      'Calm, non-invasive 12-lead resting ECG recordings that capture the electrical rhythm of the heart to support preventive screening and cardiac consultation.',
    heroHeading: 'Listening Closely to Every Heartbeat',
    heroSummary:
      'An electrocardiogram (ECG) records the electrical signals of your heart at rest, offering essential baseline insight for routine checks and cardiac care.',
    procedureOverview:
      'You rest comfortably on an examination couch while small adhesive sensor leads are placed on the chest, arms, and legs. The recording is painless and takes only a few minutes while you breathe calmly.',
    procedureSteps: [
      {
        title: 'Brief Rest & Settling In',
        detail: 'Taking a few quiet minutes before recording helps establish a true resting heart rhythm.',
      },
      {
        title: 'Sensor Placement',
        detail: 'Trained technicians gently position disposable electrodes on clean skin areas with full respect for privacy.',
      },
      {
        title: 'Waveform Recording',
        detail: 'The ECG system captures a clean multi-lead electrical trace while you lie still and relaxed.',
      },
      {
        title: 'Report Handover',
        detail: 'The recorded tracing and report are prepared for your physician or scheduled consultation.',
      },
    ],
    availableCategories: [
      {
        title: 'Resting 12-Lead ECG',
        note: 'Standard resting evaluation of cardiac rhythm and electrical conduction.',
      },
      {
        title: 'Pre-Consultation Baseline ECG',
        note: 'Coordinated ahead of internal medicine or cardiology appointments.',
      },
      {
        title: 'Preventive Check Cardiac Screening',
        note: 'Included within selected preventive health packages upon enquiry.',
      },
    ],
    preparationNotes: [
      'Avoid applying thick body lotions, oils, or powders on the chest before your ECG so sensors adhere cleanly.',
      'Wear a comfortable, easily removable top or buttoned shirt.',
      'Avoid rushing immediately before the test; arrive a few minutes early so your heart rate is settled.',
      'Bring any prior ECG tracings so your clinician can compare baseline patterns.',
    ],
    appointmentInfo:
      'Resting ECG appointments can be booked individually or coordinated alongside blood testing or doctor consultations.',
    faqs: [
      {
        question: 'Does an ECG send electricity into my body?',
        answer:
          'No. An ECG only records the natural electrical activity produced by your heart. It is completely non-invasive and painless.',
      },
      {
        question: 'Do I need to fast before a resting ECG?',
        answer:
          'Fasting is not normally required for a resting ECG alone. If you are combining it with fasting blood tests, follow the blood test preparation guidance.',
      },
      {
        question: 'Should I bring older ECG reports?',
        answer:
          'Yes. Bringing previous ECG tracings is very helpful for your doctor when reviewing changes over time.',
      },
    ],
    relatedIds: ['tmt', 'blood-labs', 'health-packages'],
    visualKey: 'ecg',
    motif: 'waveform',
  },
  {
    id: 'tmt',
    route: '/services/tmt',
    name: 'TMT Services',
    shortName: 'TMT',
    indexLabel: '05',
    tagline: 'Supervised treadmill stress evaluation under clinical observation.',
    shortDescription:
      'Structured Treadmill Test (TMT) cardiac stress evaluations monitoring heart rhythm and blood pressure response during gradually paced walking.',
    heroHeading: 'Evaluating Cardiac Response in Motion',
    heroSummary:
      'A Treadmill Test (TMT) assesses how your heart performs during controlled physical exertion while ECG readings and blood pressure are monitored continuously.',
    procedureOverview:
      'Under trained clinical supervision, baseline ECG and blood pressure readings are recorded before you begin walking on a medical treadmill. Speed and incline increase gradually in structured stages while your comfort and vitals are closely monitored.',
    procedureSteps: [
      {
        title: 'Pre-Test Assessment',
        detail: 'Clinician referral, symptom history, baseline blood pressure, and resting ECG are checked prior to starting.',
      },
      {
        title: 'Lead Preparation',
        detail: 'ECG sensors and a blood pressure cuff are secured comfortably so you can walk freely.',
      },
      {
        title: 'Graded Treadmill Walk',
        detail: 'You walk at a gradually increasing pace and incline while staff monitor your ECG trace and check how you feel at each stage.',
      },
      {
        title: 'Monitored Recovery & Review',
        detail: 'After stopping the treadmill, you rest while recovery heart rate and blood pressure return toward baseline.',
      },
    ],
    availableCategories: [
      {
        title: 'Clinician-Referred Cardiac Stress Test',
        note: 'Exercise ECG evaluation for exertional symptom assessment as prescribed by your physician.',
      },
      {
        title: 'Preventive Cardiac Fitness Evaluation',
        note: 'Structured stress evaluation coordinated as part of comprehensive cardiac screening.',
      },
    ],
    preparationNotes: [
      'Wear comfortable athletic walking shoes and loose, breathable two-piece clothing.',
      'Have a light meal 2 to 3 hours prior rather than arriving either completely empty-stomach or immediately after a heavy meal—confirm exact instructions when booking.',
      'Avoid caffeine, smoking, or heavy exertion immediately prior to your appointment.',
      'Ask your prescribing doctor ahead of time whether any regular cardiac medications should be continued or adjusted before the TMT.',
      'Bring your doctor’s referral, medication list, and previous ECG or cardiac reports.',
    ],
    appointmentInfo:
      'TMT sessions are strictly scheduled by prior appointment so clinical supervision and dedicated testing time are reserved for you.',
    faqs: [
      {
        question: 'What footwear should I wear for a TMT?',
        answer:
          'Wear clean, supportive walking or running shoes with good grip. Avoid sandals, heels, or loose slippers.',
      },
      {
        question: 'What if I feel tired or uncomfortable during the test?',
        answer:
          'You are continuously monitored and can communicate with the supervising team at any moment. The test can be paused or stopped whenever clinically indicated or if you feel unable to continue.',
      },
      {
        question: 'Do I need a doctor’s prescription for a TMT?',
        answer:
          'Yes, please confirm with our appointment desk and bring your doctor’s referral along with your current medication list.',
      },
    ],
    relatedIds: ['ecg', 'health-packages', 'departments-consultation'],
    visualKey: 'tmt',
    motif: 'cadence',
  },
  {
    id: 'health-packages',
    route: '/health-packages',
    name: 'Health Packages',
    shortName: 'Health Packages',
    indexLabel: '06',
    tagline: 'Coordinated preventive diagnostic pathways in one visit.',
    shortDescription:
      'Structured diagnostic packages bringing together laboratory testing, imaging, and cardiac screening to help individuals and families plan proactive health reviews.',
    heroHeading: 'Coordinated Preventive Health Checks',
    heroSummary:
      'Choose a structured diagnostic check designed to streamline multiple tests into a single, calm, well-organised visit.',
    procedureOverview:
      'Our care coordinators help you select an appropriate package based on your goals or clinician advice, confirm fasting requirements in advance, and sequence blood collection, imaging, and cardiac checks smoothly.',
    procedureSteps: [
      {
        title: 'Package Selection & Enquiry',
        detail: 'Discuss available diagnostic packages and exact test inclusions with our appointment desk.',
      },
      {
        title: 'Preparation Briefing',
        detail: 'Receive clear pre-visit instructions covering fasting, hydration, and attire.',
      },
      {
        title: 'Coordinated Visit Flow',
        detail: 'Complete blood collection, imaging, and cardiac tests in a logical sequence with minimal waiting.',
      },
      {
        title: 'Consolidated Reporting',
        detail: 'Receive organised diagnostic reports ready for review with your preferred physician.',
      },
    ],
    availableCategories: [
      {
        title: 'Essential Baseline Health Check',
        note: 'Core laboratory screening panels for routine annual awareness.',
      },
      {
        title: 'Comprehensive Preventive Panel',
        note: 'Combined blood laboratory, ultrasound, and resting ECG evaluations.',
      },
      {
        title: 'Cardiac & Metabolic Screening',
        note: 'Focused laboratory and cardiac diagnostic assessments including ECG and clinician-advised TMT.',
      },
      {
        title: 'Senior Care Health Evaluation',
        note: 'Thoughtfully paced multi-modality diagnostics tailored for older adults.',
      },
    ],
    preparationNotes: [
      'Most comprehensive health packages involve morning fasting blood tests—confirm exact fasting hours with our team.',
      'Bring a list of current medications and any previous health check records.',
      'Wear comfortable clothing and walking shoes if your package includes ultrasound, X-ray, ECG, or TMT.',
    ],
    appointmentInfo:
      'Contact our team to receive the current detailed list of included tests and fee schedule for each package.',
    faqs: [
      {
        question: 'Can I compare what each health package covers before booking?',
        answer:
          'Yes. Use our interactive comparison view on the Health Packages page or enquire with our desk for the current test inclusion sheet.',
      },
      {
        question: 'Can a package be customised based on my doctor’s prescription?',
        answer:
          'Our coordinators can advise on available packages and additional individual tests requested by your physician.',
      },
    ],
    relatedIds: ['blood-labs', 'ecg', 'departments-consultation'],
    visualKey: 'packages',
    motif: 'compass',
  },
  {
    id: 'departments-consultation',
    route: '/departments',
    name: 'Departments & Doctor Consultation',
    shortName: 'Departments & Consultation',
    indexLabel: '07',
    tagline: 'Coordinated clinical departments and specialist consultations.',
    shortDescription:
      'Connect diagnostic testing with thoughtful medical consultations across key clinical departments for clearer next steps in your care.',
    heroHeading: 'Diagnostic Clarity Connected to Clinical Guidance',
    heroSummary:
      'Our diagnostic centre integrates laboratory, imaging, and cardiac divisions with organised doctor consultation scheduling.',
    procedureOverview:
      'Whether you need help deciding which diagnostic tests are appropriate or want to review completed reports with a physician, our reception desk coordinates consultation slots alongside your testing.',
    procedureSteps: [
      {
        title: 'Department Enquiry',
        detail: 'Share the clinical area or consultation type you need so our team can confirm current specialist schedules.',
      },
      {
        title: 'Record Preparation',
        detail: 'Bring relevant diagnostic reports, prescriptions, and medication summaries to make the most of your consultation.',
      },
      {
        title: 'In-Centre Consultation',
        detail: 'Meet in calm, private consultation suites designed for unhurried conversation.',
      },
      {
        title: 'Follow-Up Diagnostic Support',
        detail: 'If additional blood work, imaging, or cardiac checks are advised, our team helps arrange them seamlessly.',
      },
    ],
    availableCategories: [
      {
        title: 'Internal Medicine & Preventive Care',
        note: 'General adult health consultations, preventive check reviews, and diagnostic guidance.',
      },
      {
        title: 'Cardiology Consultation',
        note: 'Clinical review of resting ECG, TMT, and cardiovascular risk evaluations.',
      },
      {
        title: 'Radiology & Diagnostic Imaging',
        note: 'Ultrasound and digital X-ray interpretation and clinical imaging coordination.',
      },
      {
        title: 'Pathology & Laboratory Medicine',
        note: 'Laboratory oversight and structured diagnostic specimen reporting.',
      },
    ],
    preparationNotes: [
      'Confirm available consultation timings directly with our appointment desk before visiting.',
      'Carry recent blood reports, imaging films, ECG tracings, and a current medication list.',
    ],
    appointmentInfo:
      'Verified doctor schedules and consultation availability are shared directly by our appointment desk upon enquiry.',
    faqs: [
      {
        question: 'How can I book a doctor consultation?',
        answer:
          'Use the appointment enquiry form or call our reception desk. Our coordinators will confirm current department schedules and available consultation slots.',
      },
      {
        question: 'Can I schedule a consultation after receiving my diagnostic reports?',
        answer:
          'Yes. Many patients schedule a follow-up consultation once their blood lab, imaging, or cardiac reports are ready.',
      },
    ],
    relatedIds: ['health-packages', 'blood-labs', 'ecg'],
    visualKey: 'consultation',
    motif: 'editorial',
  },
];

export const DIAGNOSTIC_JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Choose Your Service',
    description:
      'Explore blood laboratory testing, ultrasound, X-ray, ECG, TMT, health packages, or doctor consultation based on your clinician’s referral or preventive needs.',
  },
  {
    step: '02',
    title: 'Schedule an Appointment',
    description:
      'Submit an online enquiry or speak with our desk to choose a convenient date and receive clear preparation guidance ahead of your visit.',
  },
  {
    step: '03',
    title: 'Visit the Centre',
    description:
      'Arrive at our calm, organised reception lounge where our coordinators verify your details and guide you smoothly to the right suite.',
  },
  {
    step: '04',
    title: 'Complete Your Diagnostic Test',
    description:
      'Undergo your blood sample collection, imaging scan, or cardiac assessment with attentive staff who explain every step clearly.',
  },
  {
    step: '05',
    title: 'Receive Your Report',
    description:
      'Collect your verified diagnostic report as advised at registration, ready to share with your physician or review in consultation.',
  },
];

export interface HealthPackageItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  suitableFor: string;
  modalities: {
    bloodLabs: boolean;
    ultrasound: boolean;
    xray: boolean;
    ecg: boolean;
    tmt: boolean;
    consultation: boolean;
  };
  includedDomains: string[];
  preparationSummary: string;
  enquiryNote: string;
}

export const HEALTH_PACKAGES: HealthPackageItem[] = [
  {
    id: 'essential-baseline',
    name: 'Essential Baseline Check',
    category: 'Routine Preventive Screening',
    summary:
      'A focused starting point covering core routine blood laboratory assessments to support periodic general wellness awareness.',
    suitableFor: 'Adults planning a straightforward periodic baseline check or following general clinician guidance.',
    modalities: {
      bloodLabs: true,
      ultrasound: false,
      xray: false,
      ecg: false,
      tmt: false,
      consultation: false,
    },
    includedDomains: [
      'Core Blood Laboratory Screening Categories',
      'Fasting Metabolic & Routine Pathology Assessments',
      'Organised Diagnostic Report Summary',
    ],
    preparationSummary: 'Morning fasting typically advised—confirmed at booking.',
    enquiryNote: 'Enquire for current test list and fee schedule.',
  },
  {
    id: 'comprehensive-preventive',
    name: 'Comprehensive Preventive Check',
    category: 'Multi-Modality Evaluation',
    summary:
      'Combines broad blood laboratory profiles with diagnostic ultrasound imaging, chest X-ray, resting ECG, and optional consultation scheduling.',
    suitableFor: 'Individuals seeking a structured multi-department diagnostic review in one coordinated visit.',
    modalities: {
      bloodLabs: true,
      ultrasound: true,
      xray: true,
      ecg: true,
      tmt: false,
      consultation: true,
    },
    includedDomains: [
      'Comprehensive Blood & Urine Laboratory Panels',
      'Abdominal & Pelvic Ultrasound Examination',
      'Chest X-Ray & Resting 12-Lead ECG',
      'Coordinated Doctor Consultation Option',
    ],
    preparationSummary: 'Overnight fasting & hydration guidance provided before appointment.',
    enquiryNote: 'Enquire for current test list and fee schedule.',
  },
  {
    id: 'cardiac-metabolic',
    name: 'Cardiac & Metabolic Evaluation',
    category: 'Heart & Vascular Focus',
    summary:
      'Centred around heart and metabolic diagnostics, uniting targeted blood panels with resting ECG and clinician-advised Treadmill Stress Testing (TMT).',
    suitableFor: 'Adults reviewing cardiovascular and metabolic markers in coordination with a physician.',
    modalities: {
      bloodLabs: true,
      ultrasound: false,
      xray: true,
      ecg: true,
      tmt: true,
      consultation: true,
    },
    includedDomains: [
      'Lipid, Glucose & Metabolic Blood Panels',
      'Resting 12-Lead ECG Recording',
      'Supervised Treadmill Stress Test (TMT)',
      'Cardiology or Internal Medicine Consultation Option',
    ],
    preparationSummary: 'Fasting lab slot + walking shoes & clinician clearance for TMT.',
    enquiryNote: 'Enquire for current test list and fee schedule.',
  },
  {
    id: 'senior-wellness',
    name: 'Senior Care Diagnostic Panel',
    category: 'Paced Multi-System Review',
    summary:
      'Designed with unhurried scheduling and attentive assistance across blood laboratory panels, imaging, and resting cardiac assessment.',
    suitableFor: 'Older adults and family caregivers coordinating routine periodic diagnostic reviews.',
    modalities: {
      bloodLabs: true,
      ultrasound: true,
      xray: true,
      ecg: true,
      tmt: false,
      consultation: true,
    },
    includedDomains: [
      'Routine Haematology, Renal, Liver & Metabolic Blood Panels',
      'Diagnostic Ultrasound & Chest Radiography',
      'Resting 12-Lead ECG & Guided Assistance',
      'Follow-Up Doctor Consultation Coordination',
    ],
    preparationSummary: 'Tailored medication & fasting guidance confirmed by our care desk.',
    enquiryNote: 'Enquire for current test list and fee schedule.',
  },
];

export interface DepartmentItem {
  id: string;
  index: string;
  name: string;
  summary: string;
  consultationServices: string[];
  linkedDiagnostics: string[];
  scheduleNote: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'internal-medicine',
    index: '01',
    name: 'Internal Medicine & Preventive Care',
    summary:
      'Primary adult consultations supporting preventive health planning, interpretation of laboratory panels, and coordinated referrals when specialist diagnostics are needed.',
    consultationServices: [
      'Preventive health package report review',
      'Pre-diagnostic test guidance',
      'Routine general adult medical consultation',
    ],
    linkedDiagnostics: ['Blood Labs', 'X-Ray', 'ECG', 'Health Packages'],
    scheduleNote: 'Verified physician roster and consultation timings are confirmed directly by our appointment desk.',
  },
  {
    id: 'cardiology',
    index: '02',
    name: 'Non-Invasive Cardiology',
    summary:
      'Dedicated cardiac diagnostic evaluations combining resting electrocardiograms and supervised treadmill stress testing with structured clinical review.',
    consultationServices: [
      'Resting ECG review and baseline assessment',
      'Treadmill Stress Test (TMT) evaluation',
      'Preventive cardiovascular risk consultation',
    ],
    linkedDiagnostics: ['ECG', 'TMT', 'Blood Labs'],
    scheduleNote: 'Specialist cardiology consultation slots are confirmed upon enquiry.',
  },
  {
    id: 'radiology-imaging',
    index: '03',
    name: 'Diagnostic Radiology & Ultrasound',
    summary:
      'Focused medical imaging services covering ultrasound examinations and digital X-ray studies conducted with patient comfort and clear documentation.',
    consultationServices: [
      'Ultrasound examination coordination',
      'Digital X-ray diagnostic reporting',
      'Prior-scan comparison when previous records are provided',
    ],
    linkedDiagnostics: ['Ultrasound', 'X-Ray'],
    scheduleNote: 'Imaging slots are scheduled across morning and afternoon sessions.',
  },
  {
    id: 'laboratory-medicine',
    index: '04',
    name: 'Pathology & Laboratory Medicine',
    summary:
      'Structured diagnostic specimen collection and clinical analysis across haematology, biochemistry, endocrinology, and routine pathology.',
    consultationServices: [
      'Pre-test fasting and preparation guidance',
      'Clinician-referred diagnostic blood & urine testing',
      'Structured diagnostic reporting',
    ],
    linkedDiagnostics: ['Blood Labs', 'Health Packages'],
    scheduleNote: 'Morning fasting collection begins at 7:00 AM Monday through Saturday.',
  },
  {
    id: 'womens-diagnostics',
    index: '05',
    name: 'Women’s Diagnostic Care',
    summary:
      'Attentive, private diagnostic scheduling tailored to women’s preventive blood profiles, ultrasound examinations, and consultation support.',
    consultationServices: [
      'Private ultrasound and sample collection suites',
      'Preventive metabolic, thyroid, and nutritional panels',
      'Coordinated consultation appointments',
    ],
    linkedDiagnostics: ['Blood Labs', 'Ultrasound', 'Health Packages'],
    scheduleNote: 'Dedicated appointment assistance available via phone or enquiry form.',
  },
];

export const FACILITY_SPACES = [
  {
    id: 'reception',
    title: 'Reception & Waiting Lounge',
    category: 'Arrival Experience',
    description:
      'A sunlit, calm architectural reception designed to make registration straightforward and reduce clinical waiting-room stress.',
    visualKey: 'facility' as const,
    caption: 'Representative clinical interior · Calm reception and patient seating environment',
  },
  {
    id: 'laboratory',
    title: 'Blood Sample & Laboratory Zone',
    category: 'Clinical Pathology',
    description:
      'Dedicated specimen collection bays and structured laboratory workspaces built around clean workflow discipline.',
    visualKey: 'blood' as const,
    caption: 'Representative clinical visual · Laboratory specimen preparation environment',
  },
  {
    id: 'ultrasound',
    title: 'Ultrasound Examination Suite',
    category: 'Diagnostic Imaging',
    description:
      'Quiet, private ultrasound rooms with gentle lighting and attentive communication throughout your scan.',
    visualKey: 'ultrasound' as const,
    caption: 'Representative clinical visual · Private diagnostic ultrasound examination suite',
  },
  {
    id: 'cardiac',
    title: 'ECG, TMT & Cardiac Testing Area',
    category: 'Cardiac Diagnostics',
    description:
      'Dedicated cardiac testing spaces supporting resting ECG recordings and supervised treadmill stress evaluations.',
    visualKey: 'cardiac' as const,
    caption: 'Representative clinical visual · Non-invasive cardiac monitoring workspace',
  },
  {
    id: 'consultation',
    title: 'Private Consultation Spaces',
    category: 'Doctor Consultation',
    description:
      'Quiet consultation rooms designed for clear, unhurried conversations around your health checks and diagnostic reports.',
    visualKey: 'consultation' as const,
    caption: 'Representative clinical visual · Patient and clinician consultation room',
  },
  {
    id: 'imaging-workstation',
    title: 'X-Ray & Diagnostic Review Zone',
    category: 'Radiology Suite',
    description:
      'Organised digital imaging rooms and review workstations supporting clear, well-documented radiology reporting.',
    visualKey: 'hero' as const,
    caption: 'Representative clinical visual · Diagnostic imaging review workstation',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Integrated Range of Core Diagnostics',
    detail:
      'Blood laboratory services, ultrasound, digital X-ray, ECG, TMT, health packages, and doctor consultation brought together under one organised roof.',
  },
  {
    index: '02',
    title: 'Patient-Friendly Appointment Support',
    detail:
      'Responsive coordinators help match your clinician’s prescription, clarify preparation instructions, and schedule convenient visit times.',
  },
  {
    index: '03',
    title: 'Professional Diagnostic Team',
    detail:
      'Attentive laboratory, imaging, cardiac, and front-desk staff committed to respectful, methodical care at every step.',
  },
  {
    index: '04',
    title: 'Organised Patient Experience',
    detail:
      'Thoughtful visit sequencing reduces confusion between sample collection, imaging rooms, and consultation suites.',
  },
  {
    index: '05',
    title: 'Clear Communication & Guidance',
    detail:
      'Plain-language pre-test instructions, transparent procedure explanations, and dependable updates on report collection.',
  },
];

export const PATIENT_INFO_CATEGORIES = [
  {
    id: 'appointment-info',
    title: 'Appointment Information',
    summary: 'How scheduling, confirmations, and rescheduling work at Kora Diagnostics.',
    items: [
      'Appointments can be requested online via our enquiry form, by telephone, or through WhatsApp enquiry.',
      'Our reception coordinators confirm your preferred date, slot availability, and any test-specific instructions directly.',
      'Please arrive 10 to 15 minutes before your scheduled slot so registration and preparation checks remain unhurried.',
      'If you need to reschedule, simply call or message our desk ahead of time so we can arrange an alternative slot.',
    ],
  },
  {
    id: 'test-preparation',
    title: 'Test Preparation Instructions',
    summary: 'General pre-visit guidelines; always confirm procedure-specific details with our desk.',
    items: [
      'Blood Labs: Confirm whether fasting is needed for your specific tests. Plain water is usually permitted unless your doctor advises otherwise.',
      'Ultrasound: Abdominal scans commonly require fasting, while pelvic scans may require drinking water beforehand—exact steps are confirmed at booking.',
      'X-Ray: Wear metal-free clothing near the examined area and inform staff immediately if pregnancy is possible.',
      'ECG & TMT: Avoid chest lotions or oils before testing. For TMT, wear supportive athletic walking shoes and confirm medication instructions with your physician.',
    ],
  },
  {
    id: 'documents',
    title: 'Documents to Bring',
    summary: 'Keeping essential paperwork handy ensures smooth registration and clinical accuracy.',
    items: [
      'Your doctor’s written prescription or diagnostic referral slip, if testing was clinician-advised.',
      'A valid government-issued photo identification document.',
      'Previous relevant blood reports, ultrasound scans, X-ray films, or ECG tracings for baseline comparison.',
      'A brief list of regular medications, allergies, or clinical notes shared by your physician.',
    ],
  },
  {
    id: 'general-guidance',
    title: 'General Patient Guidance',
    summary: 'Practical tips for a calm, comfortable diagnostic visit.',
    items: [
      'Wear loose, comfortable two-piece clothing, especially for ultrasound, X-ray, ECG, or health package visits.',
      'If you feel anxious around needles or enclosed spaces, let our staff know at check-in so we can support you thoughtfully.',
      'Older adults or patients requiring mobility support are welcome to bring a family member or companion.',
      'Please avoid sending sensitive clinical files through general website contact forms; share medical prescriptions directly at the centre or as guided by our staff.',
    ],
  },
  {
    id: 'report-collection',
    title: 'Report Collection Information',
    summary: 'How diagnostic reports are verified and made available after your tests.',
    items: [
      'Expected reporting guidance is confirmed at registration based on the exact tests completed during your visit.',
      'Reports can be collected in person from reception using your patient receipt or accessed through the centre’s verified delivery channel.',
      'If you have booked a follow-up consultation at Kora Diagnostics, our desk can help ensure your reports are ready ahead of your appointment.',
    ],
  },
];

export const GENERAL_FAQS = [
  {
    question: 'What diagnostic services are available?',
    answer:
      'Kora Diagnostics offers Blood Laboratory Services, Ultrasound, Digital X-Ray, Resting ECG, Treadmill Stress Testing (TMT), Preventive Health Packages, and coordinated Departments & Doctor Consultation.',
  },
  {
    question: 'How can I book an appointment?',
    answer:
      'You can request an appointment using our online appointment enquiry form, by calling our reception desk directly, or by messaging our WhatsApp enquiry desk. Our team confirms your slot and pre-test instructions.',
  },
  {
    question: 'Do I need to prepare before a blood test?',
    answer:
      'Preparation depends on the exact tests requested. Certain tests—such as fasting glucose or lipid panels—require overnight fasting, whereas others do not. Our coordinators confirm exact instructions when you book.',
  },
  {
    question: 'How can I enquire about an ultrasound?',
    answer:
      'Select Ultrasound in our appointment enquiry form or call our front desk with your doctor’s referral details. We will confirm appointment availability and whether fasting or bladder-filling preparation is required.',
  },
  {
    question: 'What should I bring for an X-Ray?',
    answer:
      'Please bring your doctor’s prescription or referral note, a valid photo ID, and any previous relevant X-ray reports. Wear comfortable clothing without metallic fasteners near the area being examined.',
  },
  {
    question: 'How can I enquire about ECG and TMT?',
    answer:
      'Contact our appointment team or submit an enquiry selecting ECG or TMT. For TMT, our coordinators will confirm prior-appointment timing, appropriate footwear, and clinician referral requirements.',
  },
  {
    question: 'Are health packages available?',
    answer:
      'Yes. We offer structured preventive health check packages spanning Essential Baseline, Comprehensive Preventive, Cardiac & Metabolic, and Senior Care pathways. Contact our desk for the current test inclusions and fee schedule.',
  },
  {
    question: 'How can I book a doctor consultation?',
    answer:
      'You can enquire through the Doctor Consultation page, the booking modal, or by phone. Our team will share verified department schedules and book a suitable consultation slot.',
  },
  {
    question: 'How can I receive my diagnostic reports?',
    answer:
      'Report handover options and expected availability depend on the tests performed and are confirmed at registration. Reports can be collected at reception or received via the centre’s verified reporting process.',
  },
];

export interface JournalArticle {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  visualKey: 'blood' | 'ultrasound' | 'cardiac' | 'facility';
  sections: { heading: string; body: string }[];
}

export const HEALTH_JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'preparing-for-fasting-blood-tests',
    category: 'Laboratory Guidance',
    readTime: '4 min read',
    title: 'How to Prepare Smoothly for Fasting Blood Laboratory Tests',
    excerpt:
      'Practical steps on hydration, timing morning appointments, and clarifying medication questions with your physician before visiting the lab.',
    visualKey: 'blood',
    sections: [
      {
        heading: 'Why Some Blood Tests Ask for Fasting',
        body: 'Nutrients absorbed after a meal can temporarily influence blood glucose and certain lipid measurements. Fasting helps provide a clearer baseline when your clinician requests these specific panels.',
      },
      {
        heading: 'Water, Coffee, and Morning Routines',
        body: 'Plain water is generally allowed during fasting and actually helps make blood sample collection smoother. Avoid tea, coffee, juices, or chewing gum unless your clinician specifically states otherwise.',
      },
      {
        heading: 'Checking Regular Medications Ahead of Time',
        body: 'Always ask your prescribing doctor before skipping or delaying regular medication. Inform our phlebotomy team when you arrive so your visit notes stay accurate.',
      },
    ],
  },
  {
    slug: 'understanding-ultrasound-and-xray-differences',
    category: 'Diagnostic Imaging',
    readTime: '5 min read',
    title: 'Ultrasound vs. X-Ray: Understanding How Each Imaging Test Helps',
    excerpt:
      'A plain-language overview of how sound-wave imaging and digital radiography complement each other during clinical evaluations.',
    visualKey: 'ultrasound',
    sections: [
      {
        heading: 'Two Distinct Ways of Looking Inside',
        body: 'Ultrasound uses high-frequency sound waves without ionising radiation and excels at viewing soft tissues, abdominal organs, and fluid-filled structures. X-ray imaging excels at showing dense structures such as bones, joints, and chest anatomy.',
      },
      {
        heading: 'Why Preparation Differs Between Scans',
        body: 'Because sound waves travel differently through air and fluid, abdominal and pelvic ultrasound scans may call for fasting or a comfortably full bladder. Routine X-rays generally require no dietary preparation—only removing metallic accessories near the scan site.',
      },
      {
        heading: 'Bringing Prior Imaging for Comparison',
        body: 'Carrying previous ultrasound or X-ray reports helps clinicians compare changes over time and makes each diagnostic visit more informative.',
      },
    ],
  },
  {
    slug: 'what-to-expect-during-ecg-and-tmt',
    category: 'Cardiac Diagnostics',
    readTime: '4 min read',
    title: 'What to Expect During a Resting ECG and Treadmill Stress Test (TMT)',
    excerpt:
      'Know the difference between resting cardiac rhythm recording and supervised exercise stress testing—and how to dress comfortably.',
    visualKey: 'cardiac',
    sections: [
      {
        heading: 'Resting ECG: A Calm Baseline Snapshot',
        body: 'A resting 12-lead ECG records your heart’s natural electrical signals while you lie comfortably for a few minutes. It is non-invasive, painless, and often serves as a routine starting point.',
      },
      {
        heading: 'Treadmill Stress Testing (TMT): Observing Cardiac Response',
        body: 'A TMT monitors your ECG tracing and blood pressure while you walk on a medical treadmill as speed and incline increase gradually under trained supervision.',
      },
      {
        heading: 'Simple Steps to Feel Prepared',
        body: 'Skip chest lotions before either test so sensor leads stick reliably. For TMT, wear supportive walking shoes, breathable two-piece attire, and confirm medication guidance with your physician.',
      },
    ],
  },
  {
    slug: 'planning-a-preventive-health-check',
    category: 'Preventive Care',
    readTime: '3 min read',
    title: 'Making the Most of a Coordinated Preventive Health Package',
    excerpt:
      'How to sequence blood tests, imaging, cardiac screening, and follow-up doctor consultation into one calm morning visit.',
    visualKey: 'facility',
    sections: [
      {
        heading: 'Choosing a Pathway That Fits Your Goals',
        body: 'Preventive health checks are most useful when matched thoughtfully to your age, lifestyle, and physician advice. Speaking briefly with our care coordinators helps clarify what each available package covers.',
      },
      {
        heading: 'Sequencing Tests Comfortably',
        body: 'Morning appointments allow fasting blood samples and abdominal ultrasound scans to be completed first, followed by light refreshments before resting ECG or consultation sessions.',
      },
      {
        heading: 'Turning Reports Into Confident Next Steps',
        body: 'Diagnostic numbers are most meaningful when reviewed in context with a qualified doctor who knows your personal medical history.',
      },
    ],
  },
];
