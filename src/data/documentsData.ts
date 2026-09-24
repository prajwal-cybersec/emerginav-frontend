// ============================================================
//  EmerginAV — Document Guide Static Data
//  All 23 Indian government documents with accurate content
//  researched from official government portals.
// ============================================================

export type DocumentCategory =
  | 'identity'
  | 'residency'
  | 'civil'
  | 'property'
  | 'welfare'
  | 'travel'
  | 'business';

export interface PortalLink {
  label: string;
  url: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  detail: string;
}

export interface IfLostSection {
  immediateSteps: string[];
  blockOrDeactivate: string;
  duplicateProcess: string[];
  helpline: string;
  reportingPortal: PortalLink | null;
  differFromFresh: string;
}

export interface DocumentGuide {
  id: string;
  name: string;
  category: DocumentCategory;
  emoji: string;
  shortDesc: string;
  whoNeeds: string;
  eligibility: string[];
  requiredDocs: string[];
  onlineSteps: ProcessStep[];
  offlineSteps: ProcessStep[];
  officialPortal: PortalLink;
  processingTime: string;
  fees: string;
  notes: string[];
  ifLost: IfLostSection;
}

export const CATEGORY_META: Record<DocumentCategory, { label: string; emoji: string; color: string }> = {
  identity:  { label: 'Core Identity',            emoji: '🪪', color: 'blue'   },
  residency: { label: 'Residency & Certificates', emoji: '📜', color: 'purple' },
  civil:     { label: 'Civil Registration',        emoji: '📋', color: 'teal'   },
  property:  { label: 'Property & Land',           emoji: '🏠', color: 'orange' },
  welfare:   { label: 'Welfare & Benefits',        emoji: '🤝', color: 'green'  },
  travel:    { label: 'Travel & International',    emoji: '✈️', color: 'cyan'   },
  business:  { label: 'Business & Tax',            emoji: '💼', color: 'amber'  },
};

export const documents: DocumentGuide[] = [
  // ─────────────────────────────────────────────────────────
  // CATEGORY: CORE IDENTITY
  // ─────────────────────────────────────────────────────────
  {
    id: 'aadhaar',
    name: 'Aadhaar Card',
    category: 'identity',
    emoji: '🪪',
    shortDesc: '12-digit unique biometric identity issued by UIDAI. Required for most government services, banking, subsidies, and mobile SIM registration.',
    whoNeeds: 'Every Indian resident (including NRIs who have stayed 182+ days in India). Mandatory for LPG subsidy, bank KYC, income tax filing, and more.',
    eligibility: [
      'Indian residents of any age (including infants)',
      'NRIs who have resided in India for 182+ days in the past 12 months',
      'No income or caste criteria — universal entitlement',
    ],
    requiredDocs: [
      'Proof of Identity: Passport / Voter ID / PAN / Driving License / MNREGA Job Card',
      'Proof of Address: Ration Card / Utility Bill (< 3 months old) / Bank Passbook / Rental Agreement',
      'Date of Birth proof (for age): Birth Certificate / School Certificate / Passport',
      'For children under 5: Parent/guardian Aadhaar and Birth Certificate',
    ],
    onlineSteps: [
      { step: 1, title: 'Book Appointment', detail: 'Visit myaadhaar.uidai.gov.in → "Book an Appointment" → choose your nearest Aadhaar Seva Kendra (ASK) or Enrolment Centre.' },
      { step: 2, title: 'Arrive at Centre', detail: 'Carry original documents. At the centre, fill the Enrolment Form (also available at the counter).' },
      { step: 3, title: 'Biometric Capture', detail: 'Operator captures your photograph, all 10 fingerprints, and iris scans.' },
      { step: 4, title: 'Receive Acknowledgement Slip', detail: 'You receive an Enrolment ID (EID) slip. Use it to track your Aadhaar status at uidai.gov.in.' },
      { step: 5, title: 'Download e-Aadhaar', detail: 'Once generated (usually 30–90 days), download e-Aadhaar from myaadhaar.uidai.gov.in using your EID or registered mobile.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Locate Enrolment Centre', detail: 'Find the nearest enrolment centre at locator.uidai.gov.in or via UMANG app.' },
      { step: 2, title: 'Fill Enrolment Form', detail: 'Collect and fill the form at the centre. No prior appointment needed at most centres.' },
      { step: 3, title: 'Submit Documents & Biometrics', detail: 'Submit original documents (originals returned after verification), provide fingerprints and iris scan.' },
      { step: 4, title: 'Collect EID Slip', detail: 'Receive your 28-digit Enrolment ID receipt. Keep it safe — you\'ll need it to check status.' },
    ],
    officialPortal: { label: 'UIDAI — myAadhaar Portal', url: 'https://myaadhaar.uidai.gov.in' },
    processingTime: '30–90 days for new enrolment. Updates (name/address/DOB/mobile) take 7–30 days.',
    fees: 'New enrolment: FREE. Mandatory biometric update (every 10 years for adults): FREE. Address update online: ₹50. Other updates at Aadhaar Seva Kendra: ₹50 per update.',
    notes: [
      'You can update your address online using a registered mobile OTP — no visit required.',
      'Aadhaar is NOT a citizenship proof. It is a residence-based identity.',
      'Lock/unlock your Aadhaar biometrics at myaadhaar.uidai.gov.in anytime.',
      'Children\'s Aadhaar (Baal Aadhaar, blue) must be updated with biometrics at age 5 and 15.',
      'mAadhaar app lets you carry a digital copy and share masked Aadhaar.',
    ],
    ifLost: {
      immediateSteps: [
        'Lock your biometrics immediately at myaadhaar.uidai.gov.in (prevents misuse of fingerprint/iris data).',
        'Lock your Aadhaar number (Virtual ID-based locking) at the same portal.',
        'If you believe someone may have misused it, file a complaint at pgportal.gov.in or call 1947.',
      ],
      blockOrDeactivate: 'Go to myaadhaar.uidai.gov.in → "Lock/Unlock Biometrics" → enter your Aadhaar number and registered mobile OTP. You can also lock the Aadhaar number itself and use a Virtual ID (VID) instead.',
      duplicateProcess: [
        'If you know your Aadhaar number: Download e-Aadhaar at myaadhaar.uidai.gov.in for free.',
        'If you don\'t know your number: Use "Retrieve Aadhaar" with your registered mobile/email at myaadhaar.uidai.gov.in.',
        'For physical PVC Aadhaar card reprint: Visit myaadhaar.uidai.gov.in → "Order Aadhaar Reprint" → pay ₹50 including speed post.',
      ],
      helpline: '1947 (Aadhaar Helpline, toll-free, 24×7) | help@uidai.gov.in',
      reportingPortal: { label: 'myAadhaar — Lock Biometrics & Reprint', url: 'https://myaadhaar.uidai.gov.in' },
      differFromFresh: 'Getting a duplicate/reprint is much simpler than fresh enrolment — no biometrics recaptured if already enrolled. Just download e-Aadhaar or order a reprint online.',
    },
  },

  {
    id: 'pan',
    name: 'PAN Card',
    category: 'identity',
    emoji: '💳',
    shortDesc: '10-character alphanumeric identifier issued by Income Tax Department. Mandatory for income tax filing, banking transactions above ₹50,000, and high-value purchases.',
    whoNeeds: 'Indian citizens, NRIs, and foreign nationals earning income in India. Mandatory for filing ITR, opening bank accounts, purchasing property, and more.',
    eligibility: [
      'Indian citizens (individuals, HUFs, firms, companies, trusts)',
      'NRIs and foreign nationals with Indian taxable income',
      'No minimum age — minors can get PAN (applied by guardian)',
    ],
    requiredDocs: [
      'For Individuals: Proof of Identity (Aadhaar / Voter ID / Passport / Driving License)',
      'Proof of Address (same as identity docs above)',
      'Proof of Date of Birth (Birth Certificate / Matriculation Certificate / Passport)',
      'For Instant e-PAN: Only Aadhaar with linked mobile number needed',
    ],
    onlineSteps: [
      { step: 1, title: 'Choose Application Type', detail: 'For new PAN: Use NSDL (Protean) portal at onlineservices.nsdl.com — Form 49A (Indian citizens) or Form 49AA (foreigners). For instant e-PAN (Aadhaar-based): Visit incometax.gov.in/iec/foportal → "Instant e-PAN".' },
      { step: 2, title: 'Fill Application Form', detail: 'Enter personal details, father\'s name, DOB, address, and contact. Upload scanned documents (JPG, < 300KB each).' },
      { step: 3, title: 'Pay Fee Online', detail: 'Pay ₹107 (physical PAN within India) or ₹1,017 (dispatch outside India) via net banking / debit card / credit card.' },
      { step: 4, title: 'Submit & Save Acknowledgement', detail: 'Note the 15-digit acknowledgement number for tracking.' },
      { step: 5, title: 'Receive PAN', detail: 'Physical PAN delivered by post within 15–20 days. e-PAN (PDF) available for download within 48 hours.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Obtain Form 49A', detail: 'Download from incometax.gov.in or collect from NSDL/UTIITSL PAN centres or TIN Facilitation Centres.' },
      { step: 2, title: 'Fill & Attach Documents', detail: 'Fill the form in BLOCK letters. Attach self-attested copies of identity, address, and DOB proofs.' },
      { step: 3, title: 'Submit at PAN Centre', detail: 'Submit at nearest NSDL/UTIITSL PAN centre or TIN-FC. Pay the fee in cash or DD.' },
      { step: 4, title: 'Receive Acknowledgement', detail: 'Get a 15-digit acknowledgement receipt. PAN card delivered by post within 15–20 days.' },
    ],
    officialPortal: { label: 'NSDL (Protean) — Apply for PAN', url: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html' },
    processingTime: '15–20 working days for physical PAN. Instant e-PAN via Aadhaar: within 10 minutes.',
    fees: '₹107 (including GST) for Indian delivery. ₹1,017 for international delivery. Instant e-PAN (Aadhaar-based): FREE.',
    notes: [
      'Instant e-PAN is free and issued within minutes if your Aadhaar is linked to a mobile number.',
      'One person can have ONLY ONE PAN — having two PANs attracts a penalty of ₹10,000.',
      'PAN-Aadhaar linking is mandatory (deadline extended; check incometax.gov.in for current deadline). Failure results in PAN becoming inoperative.',
      'PAN is not address-proof — do not use it as a sole address document.',
      'NRIs can apply using Form 49AA on the same NSDL portal.',
    ],
    ifLost: {
      immediateSteps: [
        'Note your PAN number if you remember it (check old bank statements, ITR acknowledgements, Form 26AS).',
        'You can use e-PAN as a valid substitute immediately — download it for free if registered on the portal.',
        'File an FIR at your local police station if you suspect fraud or identity theft.',
      ],
      blockOrDeactivate: 'PAN cannot be "blocked" per se. Report misuse to Income Tax Department via incometaxindiaefiling.gov.in grievance portal or call 1800-103-0025.',
      duplicateProcess: [
        'Log in to NSDL or UTIITSL portal → "Reprint PAN Card" option.',
        'Enter Aadhaar and registered mobile OTP to authenticate.',
        'Pay ₹107 fee — replacement PAN card dispatched within 15–20 days.',
        'Download e-PAN free of cost from incometax.gov.in → "e-PAN" section using Aadhaar or Date of Birth.',
      ],
      helpline: '1800-103-0025 (Income Tax Helpline, toll-free) | 020-27218080',
      reportingPortal: { label: 'NSDL — Reprint PAN', url: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html' },
      differFromFresh: 'Reprint/duplicate is faster than fresh application — no fresh verification needed if PAN is already issued. Just re-authenticate with Aadhaar.',
    },
  },

  {
    id: 'voter-id',
    name: 'Voter ID / EPIC',
    category: 'identity',
    emoji: '🗳️',
    shortDesc: 'Electoral Photo Identity Card issued by Election Commission of India. Proof of citizenship and address; required for voting in elections.',
    whoNeeds: 'All Indian citizens aged 18+ who wish to vote. Also widely accepted as identity and address proof.',
    eligibility: [
      'Indian citizen aged 18 or above',
      'Ordinary resident of the constituency where applying',
      'NRIs with Indian citizenship can apply as overseas voters (Form 6A)',
    ],
    requiredDocs: [
      'Proof of Age: Birth Certificate / School Leaving Certificate / Passport / PAN Card',
      'Proof of Residence: Ration Card / Utility Bill (< 3 months) / Bank Passbook / Aadhaar Card',
      'Recent passport-size photograph',
      'For NRI/Overseas voters: Copy of Indian Passport',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit Voter Portal', detail: 'Go to voters.eci.gov.in → Click "Register as New Voter" → Select Form 6 (new registration).' },
      { step: 2, title: 'Fill Form 6', detail: 'Enter name, DOB, address details, upload photograph and supporting documents.' },
      { step: 3, title: 'Submit Application', detail: 'Submit online. Note your Application Reference Number (ARN) for tracking.' },
      { step: 4, title: 'Verification', detail: 'Booth Level Officer (BLO) may visit your residence or contact you for verification.' },
      { step: 5, title: 'Download e-EPIC', detail: 'Once approved, download your digital Voter ID (e-EPIC) from voters.eci.gov.in as a PDF.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Collect Form 6', detail: 'Get Form 6 from your nearest Electoral Registration Office (ERO) or Booth Level Officer.' },
      { step: 2, title: 'Fill & Attach', detail: 'Fill in all fields, attach passport-size photo and self-attested copies of age/residence proofs.' },
      { step: 3, title: 'Submit at ERO', detail: 'Submit at the Electoral Registration Office of your constituency. You\'ll receive an acknowledgement slip.' },
      { step: 4, title: 'Verification & Collection', detail: 'After BLO verification, physical EPIC card is either mailed or available for collection at ERO.' },
    ],
    officialPortal: { label: 'National Voter Service Portal (NVSP)', url: 'https://voters.eci.gov.in' },
    processingTime: '30–60 days for physical card. e-EPIC available for download immediately upon approval.',
    fees: 'FREE — no fee for new registration, corrections, or e-EPIC download.',
    notes: [
      'e-EPIC (digital Voter ID in PDF) is legally valid and accepted everywhere a physical card is.',
      'You can link your Voter ID to Aadhaar voluntarily via voters.eci.gov.in for deduplication.',
      'Corrections (name/photo/address) can be done online via Form 8 on voters.eci.gov.in.',
      'Check your name in the electoral roll at electoralsearch.eci.gov.in before applying.',
      'Special Summary Revision periods (usually Jan–Mar) allow bulk updates; but you can apply year-round.',
    ],
    ifLost: {
      immediateSteps: [
        'Download your e-EPIC immediately from voters.eci.gov.in — it serves as a valid replacement.',
        'Note your EPIC number if you remember it (check old documents or SMS from Election Commission).',
        'File an FIR at the local police station if identity fraud is suspected.',
      ],
      blockOrDeactivate: 'Voter ID cannot be blocked — it is a passive card. However, misuse for impersonation at polling booth should be reported to the local Returning Officer or Election Commission at 1950.',
      duplicateProcess: [
        'Visit voters.eci.gov.in → "Download e-EPIC" — free, instant, legally valid.',
        'For physical duplicate card: Submit Form 002 (or contact ERO) along with a copy of FIR (if applicable).',
        'Physical duplicate card typically takes 30–60 days via ERO.',
      ],
      helpline: '1950 (National Voter Helpline, toll-free)',
      reportingPortal: { label: 'NVSP — Download e-EPIC', url: 'https://voters.eci.gov.in' },
      differFromFresh: 'Duplicate is simpler — just download e-EPIC online. If EPIC number is unknown, ERO can retrieve it with other identity proof.',
    },
  },

  {
    id: 'passport',
    name: 'Passport',
    category: 'identity',
    emoji: '📗',
    shortDesc: 'Official travel document issued by MEA granting international travel rights. Also the strongest proof of Indian citizenship.',
    whoNeeds: 'Any Indian citizen wishing to travel abroad. Also useful as identity and citizenship proof domestically.',
    eligibility: [
      'Indian citizen of any age (minors need parental consent)',
      'For Tatkal: Urgency must be genuine (medical, employment, study abroad, etc.)',
      'NRIs renewing passport: Apply at nearest Indian Embassy/Consulate',
    ],
    requiredDocs: [
      'Proof of Date of Birth: Birth Certificate / School Leaving Certificate (Class 10 or SSC)',
      'Proof of Address: Aadhaar / Voter ID / Utility Bill / Bank Statement',
      'Proof of Identity: Aadhaar / Voter ID / PAN',
      'For minors: Parents\' passports + birth certificate + Annexure H (affidavit)',
      'For renewal: Old passport (original)',
      'For Tatkal: Annexure F + documentary proof of urgency',
    ],
    onlineSteps: [
      { step: 1, title: 'Register at Passport Seva', detail: 'Create account at passportindia.gov.in. Verify email and log in.' },
      { step: 2, title: 'Fill Application', detail: 'Select "Apply for Fresh Passport" or "Renewal". Fill all sections (personal, address, family, emergency contact). For Tatkal, select "Tatkal" scheme.' },
      { step: 3, title: 'Pay Fee Online', detail: 'Pay via net banking/card. Fresh (36-page): ₹1,500 | Fresh (60-page): ₹2,000 | Renewal (36-page): ₹1,500 | Tatkal surcharge: ₹2,000 extra.' },
      { step: 4, title: 'Book Appointment', detail: 'After payment, book appointment at nearest Passport Seva Kendra (PSK) or Post Office Passport Seva Kendra (POPSK). Tatkal appointments are same/next day.' },
      { step: 5, title: 'Visit PSK with Documents', detail: 'Carry printed application, appointment slip, original documents, and one set of self-attested copies.' },
      { step: 6, title: 'Police Verification', detail: 'Police verification is conducted (pre or post issuance depending on category). Track status at passportindia.gov.in.' },
      { step: 7, title: 'Receive Passport', detail: 'Passport dispatched via Speed Post. Track delivery with Speed Post tracking number.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Download Form', detail: 'Download passport application form from passportindia.gov.in or collect from PSK/Head Post Office.' },
      { step: 2, title: 'Fill & Attach', detail: 'Fill the form manually. Attach self-attested document copies and passport-size photos (51mm × 51mm, white background).' },
      { step: 3, title: 'Visit PSK/POPSK', detail: 'Walk in to Passport Seva Kendra or Post Office PSK during counter hours with all documents.' },
      { step: 4, title: 'Pay & Receive Slip', detail: 'Pay fee at counter. Receive application reference number for tracking.' },
    ],
    officialPortal: { label: 'Passport Seva — Apply Online', url: 'https://www.passportindia.gov.in' },
    processingTime: 'Normal: 30–45 days. Tatkal: 7–14 days. Renewal (no police verification required): 7–30 days.',
    fees: 'Fresh (36 pages): ₹1,500 | Fresh (60 pages): ₹2,000 | Child (below 18, 36 pages): ₹1,000 | Tatkal surcharge: ₹2,000 extra | Renewal: ₹1,500',
    notes: [
      'ECR (Emigration Check Required) stamping is removed for educated applicants — ensure "ECNR" is printed.',
      'Renewal is possible up to 1 year before expiry; or anytime if pages are exhausted or passport is damaged.',
      'Tatkal passports are issued quickly but attract police verification post-issuance.',
      'mPassport Seva app available on Android and iOS for tracking and appointment booking.',
      'Diplomatic and Official passports are applied through the Ministry / employer.',
    ],
    ifLost: {
      immediateSteps: [
        'File an FIR at the nearest police station immediately — this is mandatory for passport loss reporting.',
        'Visit passportindia.gov.in to report the lost/damaged passport online — required before applying for a new one.',
        'If lost abroad: Contact the nearest Indian Embassy or High Commission immediately.',
        'Do NOT travel on the lost passport if you recover it — it will be cancelled.',
      ],
      blockOrDeactivate: 'Report the loss at passportindia.gov.in → "Report Lost/Damaged Passport." The passport is immediately flagged/cancelled in the system, preventing misuse at immigration.',
      duplicateProcess: [
        'Apply for a fresh passport (not renewal) after reporting the loss.',
        'Required: FIR copy, Annexure F (self-declaration of loss), ID proof, address proof.',
        'Select "Lost/Damaged" as reason during application — this category has dedicated processing.',
        'Tatkal option available if replacement needed urgently.',
      ],
      helpline: '1800-258-1800 (Passport Seva, toll-free) | +91-11-2338-6622',
      reportingPortal: { label: 'Passport Seva — Report Lost Passport', url: 'https://www.passportindia.gov.in' },
      differFromFresh: 'Differs from fresh — FIR copy and Annexure F are additional requirements. Police verification is always conducted for lost passport cases.',
    },
  },

  {
    id: 'driving-license',
    name: 'Driving License',
    category: 'identity',
    emoji: '🚗',
    shortDesc: 'Official government licence issued by RTOs authorising operation of motor vehicles. Also widely accepted as photo identity proof.',
    whoNeeds: 'Any person who wishes to legally drive a motor vehicle on public roads in India. Mandatory for vehicle operation.',
    eligibility: [
      'Learner\'s Licence: Minimum age 16 (gearless/light vehicles), 18 (all other vehicles)',
      'Permanent DL: Must hold valid Learner\'s Licence for at least 30 days',
      'Must pass a driving test at the RTO',
      'Must meet medical fitness criteria (vision, no disqualifying conditions)',
    ],
    requiredDocs: [
      'Proof of Age: Birth Certificate / Class 10 Certificate / Passport / Aadhaar',
      'Proof of Address: Aadhaar / Ration Card / Utility Bill / Voter ID',
      'Passport-size photographs (typically 2)',
      'Medical Certificate (Form 1A) signed by a registered medical practitioner',
      'For Learner\'s Licence: Application Form 2 | For Permanent DL: Form 4',
    ],
    onlineSteps: [
      { step: 1, title: 'Register at Sarathi', detail: 'Visit parivahan.gov.in → "Driving Licence" → Select your state RTO.' },
      { step: 2, title: 'Apply for Learner\'s Licence', detail: 'Fill Form 2 online. Upload documents. Pay LL fee (₹150–₹300 depending on vehicle class).' },
      { step: 3, title: 'Book LL Test Slot', detail: 'Book an online test slot. Study the Highway Code / traffic rules. Appear for computer-based test at RTO (or online for some states).' },
      { step: 4, title: 'Receive Learner\'s Licence', detail: 'On passing, LL is issued (valid for 180 days). Practice driving during this period.' },
      { step: 5, title: 'Apply for Permanent DL', detail: 'After minimum 30 days of holding LL, apply for Permanent DL at parivahan.gov.in → Form 4. Book driving test slot at RTO.' },
      { step: 6, title: 'Appear for Driving Test', detail: 'Bring your own vehicle or RTO vehicle (if applicable). Pass the driving test.' },
      { step: 7, title: 'Receive DL', detail: 'DL printed and dispatched by post, or collect from RTO. Smart card DL may be issued.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit RTO', detail: 'Go to your local Regional Transport Office with all original documents.' },
      { step: 2, title: 'Collect & Fill Forms', detail: 'Obtain Form 2 (Learner\'s) or Form 4 (Permanent). Fill and attach documents.' },
      { step: 3, title: 'Pay & Book Test', detail: 'Pay fee at the RTO counter. Get a test date for Learner\'s / Driving test.' },
      { step: 4, title: 'Appear for Test & Collect', detail: 'Pass the test and collect your DL (or receive it by post).' },
    ],
    officialPortal: { label: 'Parivahan Sewa — Driving Licence', url: 'https://parivahan.gov.in/parivahan/en/content/driving-licences' },
    processingTime: 'Learner\'s Licence: Same day (if online test passed). Permanent DL: 7–30 days after driving test.',
    fees: 'Learner\'s Licence: ₹150–₹300 | Permanent DL: ₹200–₹500 | Renewal: ₹200–₹400 | Additional vehicle class: ₹300–₹500 (fees vary by state)',
    notes: [
      'International Driving Permit (IDP) can be applied at RTO for driving abroad.',
      'DL renewal must be done before expiry or within 30 days after (grace period).',
      'DigiLocker stores your DL digitally — accepted as valid across India.',
      'Driving after expiry is an offence under MV Act.',
      'Some states have automated driving test tracks (e.g., Bangalore, Delhi) — check your state RTO.',
    ],
    ifLost: {
      immediateSteps: [
        'File an FIR or get a Non-Traceable Certificate (NTC) from the police for the lost DL.',
        'Do not drive until you have a valid replacement — driving without licence is an offence.',
      ],
      blockOrDeactivate: 'Driving Licences are not "blocked" as they are physical documents. However, misuse can be reported to the local RTO. The DL number remains the same — a duplicate is issued with the same number.',
      duplicateProcess: [
        'Visit parivahan.gov.in → "Duplicate DL" or visit your issuing RTO.',
        'Submit: FIR/NTC copy, application (Form LLD), address proof, photograph.',
        'Pay the duplicate DL fee (₹200–₹400 depending on state).',
        'Duplicate DL issued with same DL number and validity.',
      ],
      helpline: '1800-120-1553 (Parivahan Helpline) | Contact your State RTO',
      reportingPortal: { label: 'Parivahan — Duplicate DL Application', url: 'https://parivahan.gov.in/parivahan/en/content/duplicate-dl-application' },
      differFromFresh: 'Duplicate does not require fresh driving test — same DL number is re-issued. Police NTC/FIR is the key additional document.',
    },
  },

  // ─────────────────────────────────────────────────────────
  // CATEGORY: RESIDENCY & CERTIFICATES
  // ─────────────────────────────────────────────────────────
  {
    id: 'ration-card',
    name: 'Ration Card',
    category: 'residency',
    emoji: '🌾',
    shortDesc: 'State-issued document granting access to subsidised food grains through the Public Distribution System (PDS). Three types: APL (Above Poverty Line), BPL (Below Poverty Line), AAY (Antyodaya Anna Yojana).',
    whoNeeds: 'Households seeking subsidised food grains (BPL/AAY families). Also widely used as residence/address proof.',
    eligibility: [
      'AAY (Antyodaya Anna Yojana): Poorest of the poor, destitute families, no regular income',
      'BPL (Below Poverty Line): Annual household income below state-specified threshold',
      'APL (Above Poverty Line): All other households — gets grains at near-market price',
      'One ration card per household; all family members are included',
    ],
    requiredDocs: [
      'Head of household Aadhaar + all family members\' Aadhaar',
      'Proof of residence: Utility bill / Rent agreement / Bank passbook',
      'Bank account details (for subsidy direct benefit transfer)',
      'Passport-size photograph of head of household',
      'Income certificate (for BPL/AAY classification)',
      'Surrender certificate if previously held ration card in another state',
    ],
    onlineSteps: [
      { step: 1, title: 'Find Your State Portal', detail: 'Ration card is state-specific. Visit nfsa.gov.in → "States/UTs Portals" to find your state food department portal. E.g., Delhi: ration.jantasamvad.org | Maharashtra: mahafood.gov.in | Karnataka: ahara.kar.nic.in.' },
      { step: 2, title: 'Register & Apply', detail: 'Create an account on your state portal. Fill the ration card application form with family member details and Aadhaar numbers.' },
      { step: 3, title: 'Upload Documents', detail: 'Upload residence proof, income proof, and photographs as required.' },
      { step: 4, title: 'Track & Collect', detail: 'Note application reference number. Physical card is typically collected from the local ration shop (FPS) or mailed.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Block/Tehsil Office', detail: 'Go to your nearest Food & Civil Supplies Department office or Tehsildar office.' },
      { step: 2, title: 'Fill Application Form', detail: 'Obtain and fill ration card application form. Attach documents and photograph.' },
      { step: 3, title: 'Submit & Collect Receipt', detail: 'Submit at the counter, get an acknowledgement. Physical card issued within 30–60 days.' },
    ],
    officialPortal: { label: 'NFSA — State Portals Directory', url: 'https://nfsa.gov.in/portal/ration_card_state_portals_aa' },
    processingTime: '30–60 days (varies by state).',
    fees: 'Typically FREE or a nominal fee of ₹5–₹50 depending on state.',
    notes: [
      'Ration card applications are ENTIRELY state-specific — there is no central application portal.',
      'One Nation One Ration Card (ONORC) allows portability across states — link your ration card to Aadhaar to use it anywhere.',
      'Aadhaar seeding of all family members is mandatory for continued benefits.',
      'Digital ration cards (e-ration cards) are available in most states via UMANG app.',
    ],
    ifLost: {
      immediateSteps: [
        'Note your ration card number (check old receipts or your state\'s food portal).',
        'Contact your local ration shop (FPS) dealer — they maintain records.',
      ],
      blockOrDeactivate: 'No blocking mechanism. Report misuse to your state Food & Civil Supplies Department or district supply officer.',
      duplicateProcess: [
        'Apply for duplicate at your state food department portal (same portal as application).',
        'Submit: Application form, Aadhaar, residence proof, FIR if lost (some states require it).',
        'Duplicate card issued within 15–30 days.',
      ],
      helpline: '1967 or 14445 (National Food Security Helpline) | State-specific helplines on nfsa.gov.in',
      reportingPortal: { label: 'NFSA — State Portals', url: 'https://nfsa.gov.in/portal/ration_card_state_portals_aa' },
      differFromFresh: 'Duplicate requires the existing card number. The family data is already in the system — no fresh income assessment needed.',
    },
  },

  {
    id: 'domicile',
    name: 'Domicile Certificate',
    category: 'residency',
    emoji: '🏡',
    shortDesc: 'Certificate issued by state government confirming you are a resident of that state. Required for state government jobs, educational reservations, and local benefits.',
    whoNeeds: 'Persons applying for state government jobs, state university admissions under domicile quota, or state-specific welfare schemes.',
    eligibility: [
      'Must be a permanent resident of the state (typically 15+ years of continuous residence, or born in the state)',
      'Parents\' residence proof may be accepted for children born in the state',
      'Criteria vary by state — some require 3 years, others 15 years of residence',
    ],
    requiredDocs: [
      'Aadhaar card',
      'Residence proof showing long-term stay: Property documents / Old utility bills / School certificates from the state',
      'Birth certificate (if born in the state)',
      'Ration card with state address',
      'Self-declaration affidavit (notarised) regarding period of residence',
      'Parents\' domicile certificate (if applying based on parent\'s residency)',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit State e-District Portal', detail: 'Application is state-specific. Visit your state\'s e-District portal (e.g., edistrict.up.gov.in for UP | emitra.rajasthan.gov.in for Rajasthan | mahaportal.maharashtra.gov.in for Maharashtra).' },
      { step: 2, title: 'Register & Apply', detail: 'Create account. Select "Domicile Certificate" service. Fill in personal details and years of residence.' },
      { step: 3, title: 'Upload Documents', detail: 'Upload residence proof, Aadhaar, and affidavit.' },
      { step: 4, title: 'Track & Collect', detail: 'Track on portal. Download digital certificate or collect from Tehsil office.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Tehsil / SDM Office', detail: 'Go to the Sub-Divisional Magistrate (SDM) or Tehsildar office in your district.' },
      { step: 2, title: 'Fill & Submit Form', detail: 'Collect the form, fill with supporting documents and notarised affidavit.' },
      { step: 3, title: 'Receive Certificate', detail: 'Certificate issued within 7–30 days depending on state.' },
    ],
    officialPortal: { label: 'edistrict.gov.in — State Services Gateway', url: 'https://edistrict.gov.in' },
    processingTime: '7–30 days (varies by state and mode of application).',
    fees: '₹20–₹100 (varies by state). Free in some states.',
    notes: [
      'Domicile certificates are 100% state-specific — eligibility and documentation requirements vary significantly.',
      'Most states have digitised this — check your state\'s e-District portal first.',
      'Certificate is typically valid for a specified period (1–3 years) and may need renewal.',
      'Migrant workers may struggle with domicile — carry original long-term residence proofs.',
    ],
    ifLost: {
      immediateSteps: [
        'Check if a digital copy was issued — download from your state e-District portal.',
        'Look for the certificate number on old application receipts.',
      ],
      blockOrDeactivate: 'No blocking mechanism — domicile certificates are passive documents.',
      duplicateProcess: [
        'Apply for duplicate at the same Tehsil/SDM office or e-District portal.',
        'Submit: Application, Aadhaar, original application/receipt copy, and fee.',
        'Duplicate issued within 7–15 days.',
      ],
      helpline: 'Contact your District Collector or e-District Helpline (state-specific)',
      reportingPortal: { label: 'edistrict.gov.in', url: 'https://edistrict.gov.in' },
      differFromFresh: 'Duplicate application is simpler — existing records are referenced. No fresh residence verification usually required.',
    },
  },

  {
    id: 'caste-certificate',
    name: 'Caste Certificate (SC/ST/OBC)',
    category: 'residency',
    emoji: '📃',
    shortDesc: 'Certificate issued by state government confirming your Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Class (OBC) status. Required for reservations in education and government employment.',
    whoNeeds: 'Members of SC/ST/OBC communities to avail constitutional reservations in education, government jobs, and welfare schemes.',
    eligibility: [
      'Must belong to a caste listed in the central/state SC/ST/OBC list',
      'OBC certificate specifies if Non-Creamy Layer (NCL) status applies',
      'Applies to children if parents hold valid caste certificates',
      'No income criterion for SC/ST; OBC has Non-Creamy Layer (NCL) income ceiling (currently ₹8 lakh per annum)',
    ],
    requiredDocs: [
      'Aadhaar Card',
      'Parent\'s or grandparent\'s caste certificate (same caste)',
      'Ration card / School leaving certificate showing caste',
      'Residence proof',
      'Self-declaration affidavit',
      'Caste proof documents from village panchayat / community elder',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit State e-District Portal', detail: 'Caste certificates are state-specific. Find your state portal via edistrict.gov.in or your state\'s official portal.' },
      { step: 2, title: 'Apply for Caste Certificate', detail: 'Select the appropriate form (SC / ST / OBC). Fill details including caste name and sub-caste.' },
      { step: 3, title: 'Upload Documents', detail: 'Upload ancestor\'s caste proof, residence proof, and Aadhaar.' },
      { step: 4, title: 'Revenue Office Verification', detail: 'A Revenue Inspector or Circle Officer may verify your claim.' },
      { step: 5, title: 'Download Certificate', detail: 'Digital certificate available on portal post-approval. Also collect physical copy from Tehsil.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Tehsil / Revenue Office', detail: 'Go to the Tehsildar, Circle Officer, or District Magistrate office.' },
      { step: 2, title: 'Submit Application', detail: 'Fill form, attach supporting documents, and submit.' },
      { step: 3, title: 'Field Verification', detail: 'Revenue official may conduct inquiry or call witnesses.' },
      { step: 4, title: 'Receive Certificate', detail: 'Certificate issued typically within 30 days.' },
    ],
    officialPortal: { label: 'edistrict.gov.in — Caste Certificate Application', url: 'https://edistrict.gov.in' },
    processingTime: '15–45 days (varies by state).',
    fees: 'Typically FREE or ₹20–₹50 nominal fee.',
    notes: [
      'Central list SC/ST are approved by Parliament; OBC list varies between central and state lists.',
      'A caste certificate from one state may NOT be valid in another state if the caste is not listed there.',
      'OBC certificate validity is typically 1 year and must be renewed for admissions.',
      'Do not confuse SC caste list with OBC — they are separate lists.',
      'False caste certificates attract criminal prosecution under SC/ST Act.',
    ],
    ifLost: {
      immediateSteps: [
        'Check state e-District portal — digital certificate can be re-downloaded if issued digitally.',
      ],
      blockOrDeactivate: 'No blocking mechanism required — passive document.',
      duplicateProcess: [
        'Apply for duplicate at the same Tehsil/SDM office.',
        'Submit: Previous certificate number, Aadhaar, application form.',
        'Duplicate issued within 15–30 days.',
      ],
      helpline: 'District Collector / Tehsildar helpline (state-specific)',
      reportingPortal: { label: 'edistrict.gov.in', url: 'https://edistrict.gov.in' },
      differFromFresh: 'Duplicate uses existing records — faster than fresh application.',
    },
  },

  {
    id: 'income-certificate',
    name: 'Income Certificate',
    category: 'residency',
    emoji: '💰',
    shortDesc: 'Official certificate from state government certifying annual household income. Required for BPL classification, scholarships, fee waivers, and welfare scheme eligibility.',
    whoNeeds: 'Students applying for scholarships, families seeking BPL/AAY ration cards, and individuals applying for government welfare schemes with income eligibility criteria.',
    eligibility: [
      'All Indian citizens can apply — the certificate reflects actual household income',
      'No minimum or maximum income required to apply; the certificate simply states your income',
    ],
    requiredDocs: [
      'Aadhaar Card',
      'Proof of income: Salary slip / Form 16 / Employer certificate / Self-declaration for daily wage earners',
      'Ration card',
      'Residence proof',
      'Bank statements (last 3–6 months)',
      'Affidavit of income (self-declaration, notarised)',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit State e-District Portal', detail: 'Go to your state\'s e-District or CM Helpline portal. Income certificate is state-specific.' },
      { step: 2, title: 'Apply Online', detail: 'Select "Income Certificate" service. Fill details of all earning members, their income sources, and amounts.' },
      { step: 3, title: 'Upload Supporting Documents', detail: 'Upload salary slips, bank statements, or affidavit of income.' },
      { step: 4, title: 'Verification & Issuance', detail: 'Revenue Inspector may verify claims. Digital/physical certificate issued within 15–30 days.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Tehsil / Revenue Office', detail: 'Go to Tehsildar or Revenue Inspector\'s office.' },
      { step: 2, title: 'Fill & Submit', detail: 'Submit filled form with income proof documents.' },
      { step: 3, title: 'Field Verification & Certificate', detail: 'Revenue official may verify; certificate issued within 30 days.' },
    ],
    officialPortal: { label: 'edistrict.gov.in — Income Certificate', url: 'https://edistrict.gov.in' },
    processingTime: '7–30 days (varies by state).',
    fees: 'Typically FREE or ₹20–₹50.',
    notes: [
      'Income certificate validity is typically 1 year (financial year) — renew annually for ongoing benefits.',
      'For EWS (Economically Weaker Section) reservations, income must be below ₹8 lakh per annum.',
      'Daily wage workers and informal sector workers may need to submit an affidavit of income in lieu of salary slips.',
    ],
    ifLost: {
      immediateSteps: ['Check state e-District portal for digital copy.'],
      blockOrDeactivate: 'No blocking mechanism.',
      duplicateProcess: [
        'Apply for duplicate or re-download from state portal.',
        'If expired, apply fresh (annual renewal needed anyway).',
      ],
      helpline: 'District Collector / Tehsildar (state-specific)',
      reportingPortal: { label: 'edistrict.gov.in', url: 'https://edistrict.gov.in' },
      differFromFresh: 'Income certificates expire annually — in most cases, re-applying fresh is more practical.',
    },
  },

  {
    id: 'ncl-certificate',
    name: 'Non-Creamy Layer Certificate',
    category: 'residency',
    emoji: '📄',
    shortDesc: 'Certificate for OBC individuals confirming that their family income is below the Non-Creamy Layer ceiling (currently ₹8 lakh per annum). Required for OBC reservations in central government jobs and central educational institutions.',
    whoNeeds: 'OBC individuals applying for reservations in central government jobs, IITs, IIMs, NITs, and other centrally-funded institutions.',
    eligibility: [
      'Must belong to a caste in the Central OBC list',
      'Annual family income must be below ₹8 lakh (current limit as per central guidelines)',
      'Parent must not be in Group A or B Central Government service, or equivalent position',
      'Must not have inherited substantial land holdings or wealth',
    ],
    requiredDocs: [
      'OBC Caste Certificate',
      'Income proof: Salary slips / IT returns (Form 16) / Self-declaration affidavit',
      'Aadhaar Card',
      'Residence proof',
      'Parent\'s employment proof (if applicable — to check creamy layer exclusions)',
      'Bank statements',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit State e-District Portal', detail: 'Apply at your state\'s e-District portal or Tehsil office. NCL certificate is state-issued but based on central criteria.' },
      { step: 2, title: 'Fill NCL Application', detail: 'Provide OBC caste certificate number, income details for all family members, and parental employment details.' },
      { step: 3, title: 'Submit Documents', detail: 'Upload income proof, OBC certificate, and Aadhaar.' },
      { step: 4, title: 'Receive Certificate', detail: 'Certificate issued from Tehsildar/SDM after verification.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Tehsil / SDM Office', detail: 'Apply at Sub-Divisional Magistrate or Tehsildar office with all documents.' },
      { step: 2, title: 'Submit & Collect', detail: 'Certificate typically issued within 30 days.' },
    ],
    officialPortal: { label: 'edistrict.gov.in — OBC/NCL Certificate', url: 'https://edistrict.gov.in' },
    processingTime: '15–30 days.',
    fees: 'Free or ₹20–₹50 (state-dependent).',
    notes: [
      'NCL certificate validity is 1 year — must be renewed annually for admissions and job applications.',
      'Central government and state OBC lists differ — an NCL certificate for state services may not be valid for central government reservations.',
      'The ₹8 lakh limit applies to gross annual income of the family — not just individual income.',
      'SC/ST individuals do not need NCL certificates — NCL applies only to OBC.',
    ],
    ifLost: {
      immediateSteps: ['Check state portal for digital copy.'],
      blockOrDeactivate: 'No blocking needed.',
      duplicateProcess: [
        'Since NCL certificates expire annually, re-apply for a fresh one.',
        'Duplicate of a valid unexpired NCL certificate: Apply at same Tehsil office.',
      ],
      helpline: 'District Collector / Tehsildar (state-specific)',
      reportingPortal: { label: 'edistrict.gov.in', url: 'https://edistrict.gov.in' },
      differFromFresh: 'Annual renewal means fresh applications are routine. Duplicate within validity period: same process as original.',
    },
  },

  // ─────────────────────────────────────────────────────────
  // CATEGORY: CIVIL REGISTRATION
  // ─────────────────────────────────────────────────────────
  {
    id: 'birth-certificate',
    name: 'Birth Certificate',
    category: 'civil',
    emoji: '👶',
    shortDesc: 'Official record of a birth registered with the government. Mandatory for school admissions, Aadhaar enrolment for children, passport, and most government documents.',
    whoNeeds: 'Every person born in India. Parents must register births within 21 days. Late registrations require judicial/executive orders.',
    eligibility: [
      'All births in India must be registered (it is a legal obligation)',
      'Births in hospitals: Reported by hospital automatically',
      'Home births: Parents must report to local municipal/panchayat office',
    ],
    requiredDocs: [
      'Hospital discharge summary or delivery record (for institutional births)',
      'Parents\' identity proof: Aadhaar / Voter ID',
      'Parents\' marriage certificate (if available)',
      'Informant details (usually head of household)',
      'For late registration (> 21 days but < 1 year): District Registrar\'s approval',
      'For late registration (> 1 year): Court order / Executive Magistrate order',
    ],
    onlineSteps: [
      { step: 1, title: 'Report via Hospital', detail: 'Hospitals in India are mandated to report births to the local registrar. After discharge, confirm the birth has been registered.' },
      { step: 2, title: 'Check Registration at CRS Portal', detail: 'Visit crsorgi.gov.in → "Search Birth Certificate" to check if your birth is registered in the Civil Registration System.' },
      { step: 3, title: 'Apply for Certificate Online', detail: 'At crsorgi.gov.in, apply for a Birth Certificate extract. Some states allow full online issuance; others require a visit.' },
      { step: 4, title: 'Download or Collect', detail: 'Download digitally signed birth certificate or collect from Municipal/Panchayat office.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Municipal / Gram Panchayat Office', detail: 'Go to the local civil registration office within 21 days of birth (or later with appropriate authority\'s approval).' },
      { step: 2, title: 'Fill Birth Report Form', detail: 'Fill Form 1 (Report of Birth). Hospital will do this automatically for institutional births.' },
      { step: 3, title: 'Receive Certificate', detail: 'Certificate issued at the office or mailed. Some municipalities charge a small fee.' },
    ],
    officialPortal: { label: 'Civil Registration System (CRS)', url: 'https://crsorgi.gov.in' },
    processingTime: 'Immediate (for hospital births already registered). Walk-in: 1–7 days. Late registration: 30–90 days.',
    fees: 'Free within 21 days of birth. Late registration: nominal fee ₹10–₹100 depending on delay.',
    notes: [
      'All births in India MUST be registered under the Registration of Births and Deaths Act, 1969.',
      'Registering a birth is the parent\'s/guardian\'s legal duty.',
      'From 1 October 2023, birth certificates are mandatory as sole proof of date of birth for government services (per Registration of Births and Deaths Amendment Act, 2023).',
      'DigiLocker stores digitally signed birth certificates for easy access.',
    ],
    ifLost: {
      immediateSteps: [
        'Check the CRS portal (crsorgi.gov.in) — your birth may be in the national database and downloadable.',
        'Contact the municipal office where the birth was originally registered.',
      ],
      blockOrDeactivate: 'Not applicable — birth certificates cannot be blocked.',
      duplicateProcess: [
        'Apply for "Non-Availability Certificate" (NABC) if birth was not originally registered — then follow late registration process.',
        'If registered: Apply for duplicate/extract at local municipal office or via state e-District portal.',
        'Many states allow online download of duplicate: crsorgi.gov.in or state municipal portal.',
      ],
      helpline: 'Local Municipal Corporation / Gram Panchayat | State Vital Statistics Office',
      reportingPortal: { label: 'Civil Registration System (CRS)', url: 'https://crsorgi.gov.in' },
      differFromFresh: 'Duplicate is much simpler than late registration — the record exists; it\'s just a matter of getting a new copy/extract.',
    },
  },

  {
    id: 'death-certificate',
    name: 'Death Certificate',
    category: 'civil',
    emoji: '📋',
    shortDesc: 'Official government record of a death. Required for inheritance, insurance claims, property transfer, pension settlements, and removing the deceased from official records.',
    whoNeeds: 'Next-of-kin or relatives of the deceased for legal, financial, and administrative purposes.',
    eligibility: [
      'Deaths must be registered within 21 days under the Registration of Births and Deaths Act',
      'Hospital deaths: Reported automatically by the hospital',
      'Home/unnatural deaths: Family must report to local registrar; police also files report for unnatural deaths',
    ],
    requiredDocs: [
      'Hospital death summary (cause of death certification by a doctor) — for hospital deaths',
      'Deceased\'s identity proof (Aadhaar / Voter ID)',
      'Applicant\'s identity proof and relationship to deceased',
      'Police report / FIR (for unnatural/accidental deaths)',
    ],
    onlineSteps: [
      { step: 1, title: 'Hospital Reports Automatically', detail: 'Hospitals report deaths to the local registrar within 21 days. Confirm registration via crsorgi.gov.in.' },
      { step: 2, title: 'Apply for Certificate at CRS', detail: 'Visit crsorgi.gov.in → "Search Death Certificate" or apply for an extract online if state supports it.' },
      { step: 3, title: 'State Municipal Portal', detail: 'Most states have municipal/corporation portals where death certificates can be downloaded. E.g., mcgm.gov.in (Mumbai), delhigovt.nic.in (Delhi).' },
    ],
    offlineSteps: [
      { step: 1, title: 'Report to Registrar', detail: 'File death report at the local municipal/gram panchayat registrar\'s office within 21 days of death.' },
      { step: 2, title: 'Get Certificate Issued', detail: 'Death certificate typically issued on the same day for registered deaths, or within 7 days.' },
    ],
    officialPortal: { label: 'Civil Registration System (CRS)', url: 'https://crsorgi.gov.in' },
    processingTime: 'Immediate to 7 days for registered deaths. Late registrations: 30–90 days.',
    fees: 'Free within 21 days. Nominal fee ₹5–₹50 for late registration; ₹10–₹100 for certified copy.',
    notes: [
      'Without a death certificate, bank accounts, insurance, and property cannot be settled.',
      'Multiple certified copies can be obtained simultaneously — request as many as you might need.',
      'For NRIs who die abroad: Death certificate from the foreign country must be apostilled and used for Indian property matters.',
    ],
    ifLost: {
      immediateSteps: [
        'Check crsorgi.gov.in or state municipal portal for digital copy.',
      ],
      blockOrDeactivate: 'Not applicable.',
      duplicateProcess: [
        'Apply for certified copy/extract at local Municipal or Gram Panchayat office.',
        'Online download available in many states via municipal portals.',
      ],
      helpline: 'Local Municipal Corporation / Gram Panchayat office',
      reportingPortal: { label: 'Civil Registration System (CRS)', url: 'https://crsorgi.gov.in' },
      differFromFresh: 'Simple extract — records already exist, just need certified copy.',
    },
  },

  {
    id: 'marriage-certificate',
    name: 'Marriage Certificate',
    category: 'civil',
    emoji: '💍',
    shortDesc: 'Official registration of marriage under Hindu Marriage Act, Special Marriage Act, or state-specific laws. Required for name change, joint visa applications, and legal recognition of marriage.',
    whoNeeds: 'Married couples requiring legal proof of marriage for passport name change, visa, insurance, property, or overseas immigration.',
    eligibility: [
      'Hindu Marriage Act 1955: Both parties Hindu, Sikh, Jain, or Buddhist; male 21+, female 18+',
      'Special Marriage Act 1954: Any religion/inter-religious; male 21+, female 18+',
      'Muslim Personal Law: Nikah registration under respective state Muslim personal law',
    ],
    requiredDocs: [
      'Age proof of both spouses: Birth Certificate / Class 10 Certificate / Passport',
      'Address proof: Aadhaar / Voter ID',
      'Passport-size photographs of both (2–4 each)',
      'Wedding photographs',
      'Proof of solemnisation: Wedding card / Church/temple certificate (for Hindu Marriage Act registration)',
      'Two witnesses with ID proof',
      'For Special Marriage Act: Separate 30-day notice period required (magistrate publishes notice for objections)',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit State e-District Portal', detail: 'Marriage registration is state/district administered. Visit your state\'s e-District or municipal portal. E.g., igrsup.gov.in (UP) | edistrict.mp.gov.in (MP) | mcgm.gov.in (Mumbai).' },
      { step: 2, title: 'Choose Applicable Act', detail: 'Select Hindu Marriage Act (faster, no notice period) or Special Marriage Act (any religion, 30-day notice).' },
      { step: 3, title: 'Fill Application', detail: 'Both spouses\' details, marriage date, place, witnesses.' },
      { step: 4, title: 'Book Appointment & Visit Registrar', detail: 'Both spouses and two witnesses must physically appear before the Sub-Divisional Magistrate / Marriage Registrar with originals.' },
      { step: 5, title: 'Receive Certificate', detail: 'Certificate issued on the day of appointment (Hindu Marriage Act) or after 30-day notice period (Special Marriage Act).' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Sub-Registrar / SDM Office', detail: 'Go with both spouses, two witnesses, all documents.' },
      { step: 2, title: 'Submit Application & Documents', detail: 'Pay registration fee and submit.' },
      { step: 3, title: 'Certificate Issued', detail: 'Same-day or within 7 days for Hindu Marriage Act. 30+ days for Special Marriage Act.' },
    ],
    officialPortal: { label: 'edistrict.gov.in — Marriage Registration', url: 'https://edistrict.gov.in' },
    processingTime: 'Hindu Marriage Act: Same-day to 7 days. Special Marriage Act: 30+ days (mandatory notice period).',
    fees: '₹100–₹500 depending on state and act. Some states charge more for late registrations.',
    notes: [
      'Marriage registration is MANDATORY in India under Supreme Court ruling (Seema v. Ashwani Kumar, 2006).',
      'Register within 60 days of marriage for most states; late registration is possible but may require SDM approval.',
      'For name change post-marriage, marriage certificate + Aadhaar/passport is required.',
      'Foreign nationals marrying Indian citizens must register under the Special Marriage Act.',
    ],
    ifLost: {
      immediateSteps: [
        'Check state e-District portal for digital copy.',
        'Contact the Sub-Registrar office where marriage was registered.',
      ],
      blockOrDeactivate: 'Not applicable.',
      duplicateProcess: [
        'Apply for certified copy at Sub-Registrar or SDM office.',
        'Submit: Application form, identity proof, knowledge of original registration details (date, registration number).',
        'Duplicate typically issued within 7–15 days.',
      ],
      helpline: 'Sub-Registrar / SDM office (district-specific)',
      reportingPortal: { label: 'edistrict.gov.in', url: 'https://edistrict.gov.in' },
      differFromFresh: 'Duplicate is a certified copy of existing records — both spouses\' physical appearance may or may not be required depending on state.',
    },
  },

  // ─────────────────────────────────────────────────────────
  // CATEGORY: PROPERTY & LAND
  // ─────────────────────────────────────────────────────────
  {
    id: 'property-registration',
    name: 'Property Registration',
    category: 'property',
    emoji: '🏛️',
    shortDesc: 'Compulsory registration of property (sale deed, gift deed, mortgage, lease > 12 months) under the Registration Act, 1908, at the local Sub-Registrar\'s office.',
    whoNeeds: 'Anyone buying, selling, gifting, or mortgaging immovable property (land, house, flat) in India. Registration makes the transaction legally valid.',
    eligibility: [
      'All transactions involving immovable property above ₹100 must be registered',
      'Both buyer and seller (or legal representatives) must be present',
      'No age restriction — minors can hold property through legal guardian',
    ],
    requiredDocs: [
      'Title documents of property (previous sale deed, property tax receipt)',
      'Sale deed / Gift deed / Mortgage deed (prepared by a lawyer, on stamp paper)',
      'Aadhaar of buyer and seller',
      'PAN card (mandatory for transactions > ₹10 lakh)',
      'Encumbrance Certificate (EC) from Sub-Registrar (proves no pending liabilities)',
      'Property tax paid receipt',
      'NOC from housing society (for apartments)',
      'Two witnesses with Aadhaar',
    ],
    onlineSteps: [
      { step: 1, title: 'Verify Title & Get EC', detail: 'Check the Encumbrance Certificate on your state IGRS (Inspector General of Registration) portal. E.g., igrs.telangana.gov.in | kaveri.karnataka.gov.in | igrsup.gov.in.' },
      { step: 2, title: 'Get Stamp Paper', detail: 'Purchase stamp paper of required denomination (stamp duty = state-set percentage of property value). Can be done online via shcilestamp.com or state portal.' },
      { step: 3, title: 'Draft Deed', detail: 'Have a lawyer draft the sale/gift/mortgage deed on stamp paper.' },
      { step: 4, title: 'Book Appointment', detail: 'Book an appointment at the Sub-Registrar office online (available in most states via state IGRS portal).' },
      { step: 5, title: 'Visit Sub-Registrar with All Parties', detail: 'Buyer, seller, and two witnesses visit the Sub-Registrar with original documents and IDs. Biometric verification may be required.' },
      { step: 6, title: 'Pay Registration Fee', detail: 'Pay registration fee (typically 1% of property value, subject to state cap). Receipt issued.' },
      { step: 7, title: 'Receive Registered Document', detail: 'Registered deed with official seal returned (same day or within 7 days). Update Khata/mutation in municipal records immediately after.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Sub-Registrar Office', detail: 'Walk-in during office hours with all parties and original documents.' },
      { step: 2, title: 'Submit Deed & Pay', detail: 'Submit the stamp paper deed, pay fees. Fingerprints/photos taken.' },
      { step: 3, title: 'Receive Registered Deed', detail: 'Deed returned with official registration seal.' },
    ],
    officialPortal: { label: 'IGRS — State Property Registration Portals', url: 'https://igrs.gov.in' },
    processingTime: 'Same day to 7 days at Sub-Registrar office.',
    fees: 'Stamp Duty: 4%–8% of property value (varies by state) | Registration Fee: ~1% of property value (most states cap at ₹30,000–₹1,00,000).',
    notes: [
      'Women buyers may get reduced stamp duty in many states (0.5%–2% lower).',
      'Unregistered sale documents are NOT legally valid as title proof in courts.',
      'Update Khata (Karnataka), Patta (Tamil Nadu), or mutation records at municipality after registration.',
      'Encumbrance Certificate should be verified for minimum 15–30 years to check for any disputes.',
      'For flats: Check Occupancy Certificate (OC) and Completion Certificate (CC) from local authority.',
    ],
    ifLost: {
      immediateSteps: [
        'Contact the Sub-Registrar office where the deed was registered — they maintain original copies.',
        'File an FIR if you believe the deed was stolen.',
      ],
      blockOrDeactivate: 'Not applicable — a registered deed cannot be "blocked," but fraudulent re-registration attempts can be prevented by marking the property in state records.',
      duplicateProcess: [
        'Apply for a "Certified Copy" of the registered deed at the Sub-Registrar\'s office.',
        'Provide: Deed number, registration date, property details, identity proof.',
        'Certified copy issued within 7–30 days. Legally equivalent to the original.',
      ],
      helpline: 'IGRS Helpline (state-specific) | Local Sub-Registrar office',
      reportingPortal: { label: 'IGRS State Portal', url: 'https://igrs.gov.in' },
      differFromFresh: 'Certified copy is simple — records are always retained at Sub-Registrar office. The certified copy has equal legal standing.',
    },
  },

  {
    id: 'land-records',
    name: 'Land Records (RTC / Khata / Patta)',
    category: 'property',
    emoji: '🗺️',
    shortDesc: 'Official records maintaining ownership, area, and use of agricultural and non-agricultural land. Known as RTC (Karnataka), Patta (Tamil Nadu), Khatauni (UP), Fard (Punjab), 7/12 Extract (Maharashtra).',
    whoNeeds: 'Landowners needing proof of ownership/possession for bank loans, property disputes, sale, or government schemes.',
    eligibility: [
      'Any person owning or claiming ownership of land in India',
      'Inherited land: Legal heirs can apply for mutation (name change) after owner\'s death',
    ],
    requiredDocs: [
      'Survey number / Khasra number / Khata number of the land',
      'Proof of ownership: Previous sale deed / Inheritance documents',
      'Aadhaar of applicant',
      'For mutation: Death certificate of previous owner + legal heir certificate',
    ],
    onlineSteps: [
      { step: 1, title: 'Find Your State Land Records Portal', detail: 'Each state has its own portal: Karnataka → bhoomi.karnataka.gov.in | Maharashtra → bhulekh.mahabhumi.gov.in | Uttar Pradesh → upbhulekh.gov.in | Tamil Nadu → eservices.tn.gov.in | Rajasthan → apna.rajasthan.gov.in | Punjab → jamabandi.punjab.gov.in.' },
      { step: 2, title: 'Search / View Records', detail: 'Enter survey number, Khasra number, or owner name to view existing land records (RTC/7-12/Khatauni). Most states provide free online viewing.' },
      { step: 3, title: 'Download Extract', detail: 'Download the certified extract. In many states, the online extract is now legally valid (digitally signed).' },
      { step: 4, title: 'Apply for Mutation (if needed)', detail: 'For name change post-purchase or inheritance, apply for mutation via the state land records portal or local Tehsil.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Tehsil / Village Accountant (Patwari)', detail: 'Contact your local Patwari (village revenue official) or Tehsil office for certified copies.' },
      { step: 2, title: 'Request Extract & Pay', detail: 'Apply for RTC/7-12 extract with survey number. Pay nominal fee.' },
      { step: 3, title: 'Receive Extract', detail: 'Issued within 1–7 days.' },
    ],
    officialPortal: { label: 'Bhulekh (UP) — Land Records Portal', url: 'https://upbhulekh.gov.in' },
    processingTime: 'Online viewing: Instant. Certified copy: 1–7 days. Mutation: 30–90 days.',
    fees: 'Online extract: Free or ₹15–₹50. Certified copy: ₹20–₹100. Mutation: ₹100–₹500 (varies).',
    notes: [
      'Land records are ENTIRELY state-specific — check your state\'s official Bhulekh/land records portal.',
      'Digitisation of land records is ongoing — some rural areas may still have manual records.',
      'Mutation (name change) in land records does NOT confer title — a registered sale deed is essential.',
      'DILRMP (Digital India Land Records Modernisation Programme) is modernising records nationwide.',
    ],
    ifLost: {
      immediateSteps: [
        'Land records are government-maintained — the records cannot be "lost" from the government database.',
        'If your physical copy is lost, simply obtain a fresh certified copy from the portal or Tehsil.',
      ],
      blockOrDeactivate: 'Not applicable — land records are government-owned databases.',
      duplicateProcess: [
        'Download fresh extract from state portal (free or nominal fee).',
        'Visit Tehsil/Patwari for certified copy if required for legal purposes.',
      ],
      helpline: 'State Revenue Helpline / Tehsildar office',
      reportingPortal: { label: 'State Land Records Portal (state-specific)', url: 'https://upbhulekh.gov.in' },
      differFromFresh: 'No fresh application needed — just download/request a new copy of existing records.',
    },
  },

  // ─────────────────────────────────────────────────────────
  // CATEGORY: WELFARE & BENEFITS
  // ─────────────────────────────────────────────────────────
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat (PM-JAY) Card',
    category: 'welfare',
    emoji: '🏥',
    shortDesc: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY) provides health coverage of ₹5 lakh per family per year for secondary and tertiary hospitalisation at empanelled hospitals. World\'s largest health insurance scheme.',
    whoNeeds: 'Economically vulnerable families as identified in SECC 2011 database (Socio-Economic Caste Census). Approximately 55 crore beneficiaries.',
    eligibility: [
      'Rural: Based on SECC 2011 deprivation criteria (e.g., households with no adult member, manual scavengers, etc.)',
      'Urban: Specific occupation categories (ragpickers, domestic workers, construction workers, etc.)',
      'Check eligibility at pmjay.gov.in using your name or Aadhaar number',
      'Some states have expanded coverage — check state-specific schemes (e.g., Ayushman Bharat Mukhyamantri Amrutum in Gujarat)',
    ],
    requiredDocs: [
      'Aadhaar Card of all family members',
      'Ration Card (BPL/SECC-linked)',
      'Mobile number (registered with Aadhaar)',
      'Bank account details',
    ],
    onlineSteps: [
      { step: 1, title: 'Check Eligibility', detail: 'Visit pmjay.gov.in → "Am I Eligible?" → Enter mobile number and OTP, then search by name/Aadhaar/ration card to check if your family is covered.' },
      { step: 2, title: 'Locate Empanelled Hospital (HEM)', detail: 'If eligible, visit any Ayushman Bharat empanelled hospital. Search for nearest empanelled hospital at hospitals.pmjay.gov.in.' },
      { step: 3, title: 'KYC at Pradhan Mantri Arogya Mitra (PMAM)', detail: 'At the empanelled hospital, the PMAM (Ayushman Mitra) will verify your eligibility using Aadhaar biometrics and generate your e-card on the spot.' },
      { step: 4, title: 'Use Card', detail: 'Show e-card or ABHA (Ayushman Bharat Health Account) ID at empanelled hospitals for cashless treatment up to ₹5 lakh per year.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit CSC / Empanelled Hospital', detail: 'Visit a Common Service Centre (CSC) or empanelled hospital and ask the Ayushman Mitra to check and generate your card.' },
      { step: 2, title: 'Biometric Verification', detail: 'Aadhaar biometric verification done on the spot.' },
      { step: 3, title: 'Receive PM-JAY Card', detail: 'Card generated and printed at the centre.' },
    ],
    officialPortal: { label: 'PM-JAY — Ayushman Bharat Portal', url: 'https://pmjay.gov.in' },
    processingTime: 'Same-day card generation at empanelled hospitals/CSCs.',
    fees: 'FREE — No premium, no co-payment for beneficiaries.',
    notes: [
      'Coverage is ₹5 lakh per FAMILY per year (not per individual).',
      'Pre-existing conditions are covered from Day 1 — no waiting period.',
      'Works on portability — use at any empanelled hospital anywhere in India.',
      'Create ABHA (Ayushman Bharat Health Account) ID for unified health records.',
      'For non-eligible families: Many state governments have state-specific extensions — check with your state health department.',
    ],
    ifLost: {
      immediateSteps: [
        'Your card can be regenerated at any empanelled hospital or CSC — no need to worry.',
        'The PM-JAY entitlement is database-linked, not card-linked — treatment is possible with Aadhaar even without physical card.',
      ],
      blockOrDeactivate: 'Not applicable for lost physical card. If you suspect fraudulent use, call 14555.',
      duplicateProcess: [
        'Visit any empanelled hospital or CSC.',
        'Ayushman Mitra will re-verify your Aadhaar and reprint the card on the spot.',
        'Free of charge.',
      ],
      helpline: '14555 (Ayushman Bharat Helpline, toll-free, 24×7)',
      reportingPortal: { label: 'PM-JAY Official Portal', url: 'https://pmjay.gov.in' },
      differFromFresh: 'Regeneration is instant and free — no re-application. The card is just a physical representation of an eligibility record.',
    },
  },

  {
    id: 'udid',
    name: 'Disability Certificate (UDID)',
    category: 'welfare',
    emoji: '♿',
    shortDesc: 'Unique Disability ID (UDID) card issued to persons with disabilities (PwD) to access reservations, concessions, and welfare schemes across India under the Rights of Persons with Disabilities Act, 2016.',
    whoNeeds: 'Persons with any of the 21 recognised disabilities (physical, visual, hearing, intellectual, mental health, etc.) to avail government reservations and concessions.',
    eligibility: [
      'Person with any disability listed under RPWD Act 2016 (21 types)',
      'Disability must be assessed as 40% or more for reservation benefits',
      'Disability < 40%: Certificate issued but may not qualify for all reservations',
    ],
    requiredDocs: [
      'Aadhaar Card',
      'Medical documents: Doctor\'s assessment report, previous disability certificates (if any)',
      'Passport-size photograph',
      'Address proof',
    ],
    onlineSteps: [
      { step: 1, title: 'Register at UDID Portal', detail: 'Visit swavlambancard.gov.in → "Apply for UDID". Create account with Aadhaar and mobile number.' },
      { step: 2, title: 'Fill Application', detail: 'Enter personal details, nature of disability, and upload medical documents.' },
      { step: 3, title: 'Medical Assessment', detail: 'Application is routed to a government hospital medical board (Chief Medical Officer). You will receive an appointment for examination.' },
      { step: 4, title: 'Assessment at Hospital', detail: 'Attend medical board examination. Disability type and percentage is certified.' },
      { step: 5, title: 'Receive UDID Card', detail: 'Card generated and dispatched by post, or collect from hospital. Download e-UDID from portal.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Government Hospital', detail: 'Visit the nearest government hospital with disability assessment board (CMO\'s office / district hospital).' },
      { step: 2, title: 'Medical Examination & Certificate', detail: 'Medical board examines and certifies disability. Certificate issued at hospital.' },
      { step: 3, title: 'Apply for UDID Card', detail: 'Use the certificate to apply for UDID card at the hospital or online.' },
    ],
    officialPortal: { label: 'Swavlamban Card (UDID) Portal', url: 'https://www.swavlambancard.gov.in' },
    processingTime: '30–90 days (depends on medical board appointment availability).',
    fees: 'FREE.',
    notes: [
      'UDID card is nationally portable — replaces state-wise disability certificates.',
      'Valid for lifetime for permanent disabilities; renewable for temporary/improving conditions.',
      'Concessions include: Railway/bus fare, income tax benefits, reservation in education/employment.',
      'ADIP scheme provides assistive devices to PwDs — apply separately at adip.nic.in.',
    ],
    ifLost: {
      immediateSteps: [
        'Check swavlambancard.gov.in — download e-UDID card immediately.',
      ],
      blockOrDeactivate: 'No blocking needed — UDID is database-linked.',
      duplicateProcess: [
        'Log in to swavlambancard.gov.in → "Print UDID Card" to reprint.',
        'Physical reprint can also be requested at the issuing government hospital.',
      ],
      helpline: '1800-111-990 (Divyangjan Helpline, toll-free)',
      reportingPortal: { label: 'UDID Portal — Reprint Card', url: 'https://www.swavlambancard.gov.in' },
      differFromFresh: 'Duplicate is instant online — no re-examination required.',
    },
  },

  {
    id: 'senior-citizen-card',
    name: 'Senior Citizen Card',
    category: 'welfare',
    emoji: '👴',
    shortDesc: 'State-issued identity card for persons aged 60+ granting concessions in transport, healthcare, banking, and priority services.',
    whoNeeds: 'Indian citizens aged 60 years and above to access senior citizen benefits, priority queues, and concessions.',
    eligibility: [
      'Indian citizen aged 60 years or above',
      'Must be resident of the issuing state',
    ],
    requiredDocs: [
      'Age proof (minimum 60 years): Birth Certificate / Passport / School Certificate',
      'Aadhaar Card',
      'Address proof',
      'Passport-size photograph (2–4)',
      'State-specific requirements vary — check your state social welfare department',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit State Social Welfare Portal', detail: 'Senior Citizen Card is state-specific. Check your state\'s Department of Social Welfare or Social Justice portal. E.g., dssw.delhigovt.nic.in (Delhi) | sjsa.maharashtra.gov.in (Maharashtra).' },
      { step: 2, title: 'Apply Online', detail: 'Fill application with age proof and Aadhaar details. Upload documents.' },
      { step: 3, title: 'Verification & Card', detail: 'Card issued after age verification. Some states issue it at the district level.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit District Social Welfare Office', detail: 'Go to the District Social Welfare Officer (DSWO) or Tehsil office.' },
      { step: 2, title: 'Submit Application', detail: 'Fill form, attach age proof, Aadhaar, address proof, and photographs.' },
      { step: 3, title: 'Collect Card', detail: 'Card issued within 15–30 days.' },
    ],
    officialPortal: { label: 'Ministry of Social Justice — Senior Citizens', url: 'https://socialjustice.gov.in' },
    processingTime: '15–30 days (varies by state).',
    fees: 'Typically FREE.',
    notes: [
      'Senior citizens get 40–50% concession on Indian Railways (removed during COVID, partially restored — check irctc.co.in for current status).',
      'Tax benefits: Additional ₹50,000 deduction u/s 80TTB on interest income for senior citizens.',
      'Banks must provide priority queue service and doorstep banking for senior citizens.',
      'National Helpline for Senior Citizens: 14567.',
    ],
    ifLost: {
      immediateSteps: ['Contact the issuing district social welfare office.'],
      blockOrDeactivate: 'No blocking mechanism.',
      duplicateProcess: [
        'Apply for duplicate at the same office with application form, Aadhaar, and a declaration of loss.',
        'Duplicate typically issued within 15 days.',
      ],
      helpline: '14567 (Elderline — National Helpline for Senior Citizens)',
      reportingPortal: { label: 'Elderline — Senior Citizen Helpline', url: 'https://elderline.gov.in' },
      differFromFresh: 'Duplicate is simpler — age is already verified. Just re-issue from state records.',
    },
  },

  {
    id: 'eshram',
    name: 'Labour Card (e-Shram)',
    category: 'welfare',
    emoji: '👷',
    shortDesc: 'National Database of Unorganised Workers (NDUW). The e-Shram card registers unorganised sector workers (daily wage, agricultural, domestic, construction workers, etc.) for government welfare benefits.',
    whoNeeds: 'All unorganised sector workers aged 16–59 who are not registered with EPFO/ESIC (i.e., do not have formal sector employment).',
    eligibility: [
      'Indian worker aged 16–59',
      'NOT a member of EPFO/ESIC (formal sector)',
      'Works in unorganised sector: agriculture, domestic work, construction, street vending, gig work, transport, etc.',
    ],
    requiredDocs: [
      'Aadhaar Card (mandatory)',
      'Aadhaar-linked mobile number (for OTP verification)',
      'Bank account number (savings account linked to Aadhaar for DBT)',
      'Self-declaration of occupation and income',
    ],
    onlineSteps: [
      { step: 1, title: 'Self-Registration at e-Shram', detail: 'Visit eshram.gov.in → "Register on e-Shram". Enter Aadhaar number and registered mobile OTP.' },
      { step: 2, title: 'Fill Details', detail: 'Enter occupation type, income, address, bank account details. All self-declared.' },
      { step: 3, title: 'Generate e-Shram Card', detail: 'e-Shram card generated instantly with a 12-digit UAN (Universal Account Number). Download as PDF.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit CSC (Common Service Centre)', detail: 'Visit the nearest Jan Seva Kendra / CSC with Aadhaar and mobile.' },
      { step: 2, title: 'Assisted Registration', detail: 'CSC operator assists with registration. Nominal service charge of ₹20 may apply.' },
      { step: 3, title: 'Collect e-Shram Card', detail: 'Card generated on-spot or emailed. Printed copy given.' },
    ],
    officialPortal: { label: 'e-Shram — Register Now', url: 'https://eshram.gov.in' },
    processingTime: 'Instant — card generated in real-time.',
    fees: 'FREE for self-registration. CSC may charge ₹20 service fee.',
    notes: [
      'e-Shram registered workers get ₹2 lakh accident insurance under PM Suraksha Bima Yojana (PMSBY).',
      'Gig workers (Ola, Swiggy, Zomato, Urban Company partners) are eligible.',
      'The UAN can be used across states — nationally portable registration.',
      'Various state governments offer additional benefits to e-Shram registered workers.',
    ],
    ifLost: {
      immediateSteps: ['Log in to eshram.gov.in — the card can be downloaded again anytime.'],
      blockOrDeactivate: 'No blocking needed.',
      duplicateProcess: [
        'Simply log in to eshram.gov.in with your Aadhaar and download the card again.',
        'Visit CSC for assisted reprint if needed.',
      ],
      helpline: '14434 (e-Shram Helpline, toll-free)',
      reportingPortal: { label: 'e-Shram Portal', url: 'https://eshram.gov.in' },
      differFromFresh: 'No difference — re-download anytime from the portal.',
    },
  },

  // ─────────────────────────────────────────────────────────
  // CATEGORY: TRAVEL & INTERNATIONAL
  // ─────────────────────────────────────────────────────────
  {
    id: 'visa',
    name: 'Visa (Indian Residents Travelling Abroad)',
    category: 'travel',
    emoji: '🛂',
    shortDesc: 'Entry permit required by most countries for Indian passport holders to visit. Visa requirements, procedures, and fees vary ENTIRELY by the destination country. This guide covers general principles and the e-Visa system for foreign visitors to India.',
    whoNeeds: 'Indian citizens travelling abroad (visa requirements depend on destination). Also covers Indian e-Visa for foreign nationals visiting India.',
    eligibility: [
      'Indian Citizens: Requirements depend entirely on your destination country. Check IATA Travel Centre or the destination country\'s embassy website.',
      'Visa-free/Visa-on-arrival destinations for Indian passport holders: Over 60 countries (check current list as it changes).',
      'For India e-Visa (for foreign nationals): Citizens of 166+ eligible countries can apply online.',
    ],
    requiredDocs: [
      'Valid Indian Passport (6+ months validity beyond travel date)',
      'Recent passport-size photographs (specifications vary by country)',
      'Completed visa application form (embassy-specific)',
      'Proof of accommodation in destination country',
      'Return flight tickets / Travel itinerary',
      'Bank statements / Financial proof (last 3–6 months)',
      'Travel insurance (mandatory for Schengen and some others)',
      'Invitation letter (for business/family visit visas)',
      'Specific requirements vary by country — always check destination embassy website',
    ],
    onlineSteps: [
      { step: 1, title: 'Check Destination Requirements', detail: 'Visit the official embassy/consulate website of your destination country in India, or check iatatravelcentre.com for visa requirements for Indian passport holders.' },
      { step: 2, title: 'Apply at Embassy/Visa Centre', detail: 'Most countries process visas through official Visa Application Centres (VACs) like VFS Global (vfsglobal.com) or BLS International. Book appointment online at the VAC website.' },
      { step: 3, title: 'Submit Documents', detail: 'Visit the VAC with all required documents, biometrics (fingerprints/photo). Application submitted to embassy.' },
      { step: 4, title: 'Track & Collect', detail: 'Track visa status online. Passport returned with visa stamp or rejection within the processing time (1–15 working days typically).' },
    ],
    offlineSteps: [
      { step: 1, title: 'Walk-in at Embassy/VAC', detail: 'Some embassies accept walk-in applications (rare). Most require pre-booked appointments at VAC.' },
      { step: 2, title: 'Submit Passport & Documents', detail: 'Biometrics captured. Passport submitted for visa stamping.' },
    ],
    officialPortal: { label: 'Indian e-Visa Portal (for foreigners visiting India)', url: 'https://indianvisaonline.gov.in' },
    processingTime: 'Varies dramatically by country: 3 days (some South East Asian visas) to 6–8 weeks (US, UK, Schengen). Apply well in advance.',
    fees: 'Varies entirely by country: Free (Nepal, Bhutan) to $160+ (US visa). Schengen: €90. UK: £115+.',
    notes: [
      '⚠️ This guide provides general guidance only. Visa requirements change frequently — ALWAYS verify with the official embassy/consulate of the specific destination country.',
      'US visa holders can visit Canada and Mexico without a separate visa in some circumstances.',
      'Schengen visa covers 27 EU countries.',
      'Apply for passport renewal BEFORE applying for visa if your passport has < 6 months validity.',
      'Indian-origin OCI card holders generally do not need a visa for India.',
    ],
    ifLost: {
      immediateSteps: [
        'If you lose your passport WITH the visa stamp, report to the nearest Indian Embassy immediately for an Emergency Travel Document (ETD).',
        'Also contact the issuing country\'s embassy/consulate in India — some countries issue emergency visa stamps for replacement passports.',
        'File an FIR in India (or police report abroad if lost overseas).',
      ],
      blockOrDeactivate: 'A visa in a lost passport is rendered invalid when the passport is cancelled. You will need to apply for a fresh visa in the new passport (some countries allow transfer of validity).',
      duplicateProcess: [
        'Apply for a fresh visa in your new passport — most countries do not issue visa duplicates.',
        'Some countries (e.g., USA, UK) may allow transferring visa validity to new passport with relevant documents — check with destination country\'s embassy.',
      ],
      helpline: 'Indian Embassy in destination country | Ministry of External Affairs: +91-11-2301-2113 | Passport Seva: 1800-258-1800',
      reportingPortal: { label: 'MEA — Overseas Indians Portal', url: 'https://passport.gov.in' },
      differFromFresh: 'Typically requires fresh visa application — no "duplicate" mechanism exists for visa stamps.',
    },
  },

  {
    id: 'oci-card',
    name: 'OCI Card (Overseas Citizen of India)',
    category: 'travel',
    emoji: '🌏',
    shortDesc: 'Overseas Citizen of India card gives foreign-national persons of Indian origin a lifelong, multi-entry visa to India and various rights similar to NRIs (but not Indian citizenship).',
    whoNeeds: 'Persons of Indian origin who are now citizens of a foreign country (except Pakistan and Bangladesh) and wish to visit/reside in India without visa restrictions.',
    eligibility: [
      'Former Indian citizen who acquired foreign citizenship',
      'Children/grandchildren/great-grandchildren of former Indian citizen',
      'Spouse of an Indian citizen or OCI card holder (foreign national)',
      'Citizens of Pakistan and Bangladesh are NOT eligible',
    ],
    requiredDocs: [
      'Foreign passport (current)',
      'Proof of Indian origin: Old Indian passport / Surrender Certificate / Parents\'/Grandparents\' Indian passport or birth certificate',
      'Renunciation of Indian Citizenship Certificate (if you held Indian citizenship)',
      'Proof of present foreign nationality: Current foreign passport',
      'Marriage certificate (for spouse applicants)',
      'Passport-size photographs (specific dimensions: 2"×2" white background)',
    ],
    onlineSteps: [
      { step: 1, title: 'Apply Online at OCI Services Portal', detail: 'Visit ociservices.gov.in → "New OCI Card Registration". Fill Part A of the form online.' },
      { step: 2, title: 'Print and Send/Submit', detail: 'Print the completed form. Submit to the Indian Mission/Embassy in your country (or the FRRO if already in India on a visa).' },
      { step: 3, title: 'Mission Processes & Issues OCI', detail: 'Indian Mission verifies documents and forwards to MEA. OCI card issued within 30–60 days.' },
      { step: 4, title: 'U-Visa Stamp', detail: 'The existing foreign passport gets a U-visa sticker, and a separate OCI booklet is issued. When renewing foreign passport, only the new passport needs a new U-visa sticker (not the OCI booklet).' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit Indian Embassy / High Commission', detail: 'If abroad: Visit your nearest Indian Mission with all documents. If in India: Visit FRRO (Foreigners Regional Registration Office) at frro.gov.in.' },
      { step: 2, title: 'Submit Application', detail: 'Pay fee and submit physical application.' },
    ],
    officialPortal: { label: 'OCI Services Portal — Apply Now', url: 'https://ociservices.gov.in' },
    processingTime: '30–90 days (varies by Indian Mission).',
    fees: 'USD 275 (approx. ₹23,000) for minors under 18; USD 275 for adults. Fees may vary by country — check the specific Indian Mission.',
    notes: [
      'OCI card does NOT confer Indian citizenship or voting rights.',
      'OCI holders can work, study, and own non-agricultural property in India without restrictions.',
      'Agricultural/plantation land purchase restricted for OCI holders.',
      'OCI holder children: Must register OCI separately — not automatic.',
      'New passport: Only needs a new U-visa sticker linked to new passport — OCI booklet remains valid.',
      'OCI card is permanent and lifelong — no renewal needed (but update required when foreign passport renewed up to age 20, and once after age 50).',
    ],
    ifLost: {
      immediateSteps: [
        'Report loss to nearest Indian Embassy or FRRO immediately.',
        'File a police report in the country where it was lost.',
      ],
      blockOrDeactivate: 'Report to FRRO/Indian Mission to flag the OCI number as lost — prevents misuse.',
      duplicateProcess: [
        'Apply for a fresh OCI card (marked as replacement) at ociservices.gov.in.',
        'Provide: Police report, current foreign passport, original OCI number details, applicable fee.',
        'Processing time: 30–60 days.',
      ],
      helpline: 'Indian Embassy / High Commission in your country | FRRO: +91-11-2671-1443',
      reportingPortal: { label: 'OCI Services — Report Loss / Reapply', url: 'https://ociservices.gov.in' },
      differFromFresh: 'Replacement requires FIR/police report and old OCI details. Process is otherwise similar to fresh application.',
    },
  },

  // ─────────────────────────────────────────────────────────
  // CATEGORY: BUSINESS & TAX
  // ─────────────────────────────────────────────────────────
  {
    id: 'udyam',
    name: 'Udyam Registration (MSME)',
    category: 'business',
    emoji: '🏭',
    shortDesc: 'Free, paperless, self-declaration based registration for Micro, Small, and Medium Enterprises (MSMEs) under the MSMED Act. Provides access to government schemes, priority sector lending, and MSME-specific benefits.',
    whoNeeds: 'Any business (manufacturing or service) that qualifies as Micro, Small, or Medium Enterprise based on investment and turnover criteria.',
    eligibility: [
      'Micro: Investment < ₹1 crore AND Turnover < ₹5 crore',
      'Small: Investment < ₹10 crore AND Turnover < ₹50 crore',
      'Medium: Investment < ₹50 crore AND Turnover < ₹250 crore',
      'Sole proprietors, partnerships, LLPs, companies, co-operatives, and trusts are all eligible',
    ],
    requiredDocs: [
      'Aadhaar of business owner / authorized signatory',
      'PAN of the enterprise/owner (for proprietorships: individual PAN)',
      'Bank account details',
      'Business address proof',
      'GST Number (optional, auto-fetched if available)',
      'Investment details (plant and machinery value)',
      'Turnover details (self-declared, or from ITR)',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit Udyam Registration Portal', detail: 'Go to udyamregistration.gov.in → "For New Entrepreneurs who are not Registered yet as MSME or those with EM-II" (for new registration).' },
      { step: 2, title: 'Aadhaar Validation', detail: 'Enter 12-digit Aadhaar number and registered mobile. Validate with OTP.' },
      { step: 3, title: 'PAN & GST Auto-Population', detail: 'Enter PAN — business and investment details are auto-populated from ITR and GST databases.' },
      { step: 4, title: 'Fill Enterprise Details', detail: 'Enter name of enterprise, activity type (manufacturing/services), district, bank details.' },
      { step: 5, title: 'Submit & Get Udyam Number', detail: 'Submit form. Udyam Registration Certificate (with unique Udyam Registration Number — URN) is generated and emailed instantly.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit DIC or CSC', detail: 'If Aadhaar is not linked to a mobile, visit District Industries Centre (DIC) for assisted registration.' },
      { step: 2, title: 'Assisted Online Filing', detail: 'DIC officer helps complete the online registration on the portal.' },
    ],
    officialPortal: { label: 'Udyam Registration Portal', url: 'https://udyamregistration.gov.in' },
    processingTime: 'Instant — certificate generated in real-time.',
    fees: 'COMPLETELY FREE — No government fees whatsoever. Beware of fraudulent websites charging fees.',
    notes: [
      'Udyam registration gives access to collateral-free loans under CGTMSE, priority sector lending, and ₹10,000 subsidy on patent/trademark registration.',
      'MSME registered enterprises get 45-day payment protection under MSMED Act.',
      'Udyam is self-declaration based — no inspector verification. Incorrect declarations attract penalties.',
      '⚠️ ONLY register at udyamregistration.gov.in — many fraudulent sites charge fees for this free service.',
      'Previous Udyog Aadhaar registrations must be migrated to Udyam by the mandated deadline.',
    ],
    ifLost: {
      immediateSteps: ['Certificate can be reprinted from the portal anytime.'],
      blockOrDeactivate: 'No blocking needed.',
      duplicateProcess: [
        'Visit udyamregistration.gov.in → "Print/Verify Udyam Certificate".',
        'Enter Udyam Registration Number and OTP. Download certificate instantly.',
      ],
      helpline: 'Udyam Helpdesk: champions.gov.in | 011-23063288',
      reportingPortal: { label: 'Udyam — Print Certificate', url: 'https://udyamregistration.gov.in' },
      differFromFresh: 'No difference — online reprint is instant and free.',
    },
  },

  {
    id: 'gst-registration',
    name: 'GST Registration',
    category: 'business',
    emoji: '📊',
    shortDesc: 'Registration under the Goods and Services Tax (GST) system for businesses. Mandatory above specified turnover thresholds. Provides a unique GSTIN (GST Identification Number) for tax compliance.',
    whoNeeds: 'Businesses with aggregate annual turnover exceeding ₹40 lakh (goods) or ₹20 lakh (services) in most states; ₹20 lakh/₹10 lakh for special category states. Also mandatory for inter-state suppliers, e-commerce operators, and others regardless of turnover.',
    eligibility: [
      'Mandatory: Aggregate turnover > ₹40 lakh (goods) or > ₹20 lakh (services) — states apply',
      'Mandatory regardless of turnover: Inter-state suppliers, e-commerce sellers, casual taxable persons, non-resident taxable persons',
      'Voluntary registration: Any business below threshold can register voluntarily (useful for ITC claims)',
      'Composition Scheme: Available for businesses with turnover < ₹1.5 crore',
    ],
    requiredDocs: [
      'PAN of the business/applicant',
      'Aadhaar of authorized signatory',
      'Business address proof: Utility bill / Rent agreement / NOC from owner',
      'Bank account proof: Bank statement / Cancelled cheque',
      'Photograph of authorized signatory',
      'Constitution proof: Partnership deed / Certificate of Incorporation / MOA&AOA (for companies)',
      'Digital Signature Certificate (DSC) — mandatory for companies and LLPs',
    ],
    onlineSteps: [
      { step: 1, title: 'Create GST Portal Account', detail: 'Visit gst.gov.in → "Register Now" → Select "New Registration". Enter PAN, email, and mobile. Verify with OTP.' },
      { step: 2, title: 'Fill Part A', detail: 'Generate TRN (Temporary Reference Number) by entering basic business details.' },
      { step: 3, title: 'Fill Part B', detail: 'Within 15 days of TRN, complete full application: business details, promoter info, place of business, bank account, upload documents.' },
      { step: 4, title: 'Sign Application', detail: 'Sign using DSC (companies/LLPs) or e-signature via Aadhaar OTP. Submit application.' },
      { step: 5, title: 'ARN & GST Officer Processing', detail: 'Application Reference Number (ARN) generated. GST Officer reviews within 7 working days. May raise a notice (GST REG-03) for clarification.' },
      { step: 6, title: 'Receive GSTIN', detail: 'GST Registration Certificate (GSTIN — 15-digit number) issued electronically once approved.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Visit GST Seva Kendra / Tax Consultant', detail: 'A tax consultant or CA can file on your behalf. GST Seva Kendras also assist at select locations.' },
    ],
    officialPortal: { label: 'GST Portal — Register Now', url: 'https://www.gst.gov.in' },
    processingTime: '3–7 working days if application is complete. More if GST officer raises queries.',
    fees: 'FREE — No government registration fee. Tax professionals may charge ₹500–₹5,000 for assisted filing.',
    notes: [
      'GSTIN is a 15-digit number: First 2 digits = state code | Next 10 = PAN | 13th = entity number | 14th = Z | 15th = check digit.',
      'GST returns must be filed even if business has NIL transactions — non-filing attracts late fees.',
      'Composition scheme filers pay lower tax rates but cannot claim Input Tax Credit (ITC).',
      'E-invoicing is mandatory for businesses with turnover > ₹5 crore.',
      'GST cancellation must be applied for if business closes or turnover falls below threshold.',
    ],
    ifLost: {
      immediateSteps: [
        'GST Certificate is available for download anytime on the GST portal — it cannot be "lost" in practice.',
        'Log in to gst.gov.in → "Services" → "User Services" → "View/Download Certificates".',
      ],
      blockOrDeactivate: 'If your GST login credentials are compromised, reset via gst.gov.in immediately. Report misuse to GST helpdesk.',
      duplicateProcess: [
        'Log in to gst.gov.in and download the registration certificate anytime.',
        'Certificate can also be generated by your Tax Consultant with GST portal login.',
      ],
      helpline: '1800-103-4786 (GST Helpdesk, toll-free) | helpdesk@gst.gov.in',
      reportingPortal: { label: 'GST Portal', url: 'https://www.gst.gov.in' },
      differFromFresh: 'No duplicate process needed — GST certificate is always downloadable from the portal with valid login credentials.',
    },
  },
  {
    id: 'bus-pass-karnataka',
    name: 'Bus Pass Application (Karnataka)',
    category: 'travel',
    emoji: '🚌',
    shortDesc: 'State-issued bus passes for subsidized or free travel via BMTC (Bengaluru) and KSRTC (Karnataka state-wide). Includes Student, Senior Citizen, and General passes.',
    whoNeeds: 'Students commuting to schools/colleges, senior citizens eligible for concessions, regular commuters seeking monthly/daily passes for BMTC or KSRTC.',
    eligibility: [
      'Students: Must be enrolled in a recognized educational institution in Karnataka.',
      'Senior Citizens: Must be aged 60 or above (KSRTC/BMTC).',
      'General Citizens: Any commuter can apply for daily, monthly, or yearly passes.',
    ],
    requiredDocs: [
      'Identity Proof (Aadhaar Card, Voter ID)',
      'Address Proof (Aadhaar, utility bills)',
      'For Students: Fee receipt or ID card from the institution + Principal Signature (if required offline)',
      'For Seniors: Age proof (Aadhaar, PAN, Voter ID)',
      'Passport-size photographs',
      'Caste/Income Certificate (for SC/ST concession passes if applicable)',
    ],
    onlineSteps: [
      { step: 1, title: 'Visit Seva Sindhu or Official Pass Portal', detail: 'For Student Passes, apply via the Seva Sindhu portal or the official BMTC/KSRTC student pass portal.' },
      { step: 2, title: 'Select Pass Type', detail: 'Choose BMTC (Bengaluru City) or KSRTC (Intercity/State). Select your category (Student, Senior Citizen, General).' },
      { step: 3, title: 'Upload Documents', detail: 'Upload scanned copies of your photo, Aadhaar, and fee receipt/ID (for students) or age proof (for seniors).' },
      { step: 4, title: 'Institution Approval (Students only)', detail: 'Your institution will digitally approve your student pass request through their portal.' },
      { step: 5, title: 'Payment & Scheduling', detail: 'Pay the subsidized pass fee online. Book an appointment to collect the pass or opt for postal delivery if available.' },
    ],
    offlineSteps: [
      { step: 1, title: 'Obtain Application Form', detail: 'Visit the nearest major BMTC/KSRTC bus depot or pass counter to collect the physical application form.' },
      { step: 2, title: 'Get Institution Signature (Students)', detail: 'Fill out the form and get it signed and stamped by your school or college principal.' },
      { step: 3, title: 'Submit Documents', detail: 'Submit the form along with photocopies of Aadhaar, age proof/student ID, and passport-size photos at the pass counter.' },
      { step: 4, title: 'Pay Fees', detail: 'Pay the requisite pass fee at the counter.' },
      { step: 5, title: 'Collect Pass', detail: 'Your smart card or physical pass will be issued instantly or within a few days depending on the depot.' },
    ],
    officialPortal: { label: 'BMTC Official Portal', url: 'https://mybmtc.karnataka.gov.in' },
    processingTime: 'Online: 7–15 days (depends on institution approval for students). Offline: Instant or 1–3 days.',
    fees: 'Varies by type. Students: ₹150–₹1,500 (depending on degree/distance). Senior Citizens/General: Varies by monthly/yearly tariff (plus ₹100–₹200 smart card fee).',
    notes: [
      'BMTC is strictly for Bengaluru metropolitan travel. KSRTC handles intercity and state-wide transport.',
      'Shakti Scheme: Women currently travel free on non-premium state buses (ordinary/express) by simply showing a Karnataka address proof (Aadhaar/Voter ID) — no separate smart pass is required for standard free travel.',
      'Student pass renewals happen annually at the start of the academic year.',
      'Official KSRTC portal for intercity details: ksrtc.in'
    ],
    ifLost: {
      immediateSteps: [
        'Report the loss to the nearest BMTC or KSRTC depot immediately.',
        'File an online police complaint (e-Lost report via KSP app) to get an acknowledgement, which is mandatory for a duplicate pass.',
      ],
      blockOrDeactivate: 'If it is a Smart Card wallet pass, request the transport authority to block the card to prevent misuse of funds.',
      duplicateProcess: [
        'Visit a major BMTC/KSRTC pass issuance center (e.g., Kempegowda Bus Station/Majestic).',
        'Submit the Police acknowledgement (e-Lost report).',
        'Submit a copy of your Aadhaar and a new passport-size photo.',
        'Pay the duplicate pass issuance fee and smart card cost.',
      ],
      helpline: 'BMTC: 080-22483777 | KSRTC: 080-26252625',
      reportingPortal: { label: 'KSRTC Official Portal', url: 'https://ksrtc.in' },
      differFromFresh: 'Duplicate passes require a police acknowledgement (e-Lost) and carry a penalty fee (approx ₹100–₹300) in addition to the smart card fee. Processing is usually done offline at major depots.',
    },
  },
];
