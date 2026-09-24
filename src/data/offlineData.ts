export interface OfflineCategoryInfo {
  category: string;
  name: string;
  helpline: string;
  guidance: string;
}

export const offlineHelplines: Record<string, { helpline: string; name: string; guidance: string }> = {
  medical: { helpline: '108', name: 'Medical Emergency', guidance: 'Keep patient calm. Do not move injured person unless in immediate danger. Perform CPR if not breathing.' },
  police: { helpline: '100', name: 'Police / Law Enforcement', guidance: 'Stay in a safe location. Do not confront suspects. Preserve scene and evidence.' },
  fire: { helpline: '101', name: 'Fire & Rescue Service', guidance: 'Crawl low under smoke. Check doors for heat before opening. Use stairs, never elevators.' },
  women_helpline: { helpline: '1091', name: 'Women Helpline', guidance: 'Move to a populated public area. Share live location with trusted contacts.' },
  child_abuse: { helpline: '1098', name: 'Childline / Child Protection', guidance: 'Ensure child is safe. Report details immediately to Childline or nearest police station.' },
  cybercrime: { helpline: '1930', name: 'National Cyber Crime Portal', guidance: 'Freeze bank accounts via netbanking/app. Report fraud at cybercrime.gov.in within 24 hours.' },
  domestic_violence: { helpline: '181', name: 'Domestic Violence Helpline', guidance: 'Keep emergency contact numbers handy. Identify a safe escape route from the premises.' },
  disaster: { helpline: '1078', name: 'NDRF / Disaster Management', guidance: 'Move to higher ground during floods or sturdy shelter during earthquakes. Stay away from damaged structures.' },
  anti_poison: { helpline: '1800116117', name: 'National Poison Information', guidance: 'Do not induce vomiting unless advised. Keep substance container for medical team.' },
  railway: { helpline: '139', name: 'Railway Protection Force (RPF)', guidance: 'Locate train TTE or RPF constable. Call 139 with PNR and coach details.' },
  road_accident: { helpline: '1033', name: 'National Highway Emergency', guidance: 'Turn on vehicle hazard lights. Place warning triangle 50m behind vehicle. Do not move critical victims.' },
  mental_health: { helpline: '14416', name: 'Tele-MANAS Mental Health', guidance: 'Stay with person in distress. Remove sharp objects. Connect with Tele-MANAS counsellor.' },
  senior_citizen: { helpline: '14567', name: 'Elder Line Helpline', guidance: 'Keep medical records ready. Contact Elder Line for immediate intervention.' },
  document_loss: { helpline: '100', name: 'Lost Document Reporting', guidance: 'File an e-FIR/Lost Property report online or at local police station immediately.' },
  missing_person: { helpline: '1094', name: 'Missing Person Helpline', guidance: 'Keep recent photograph ready. File missing person report at nearest police station.' },
  other: { helpline: '112', name: 'National Emergency Response (112)', guidance: 'Stay calm. Find a secure area. Dial 112 for unified emergency response.' }
};

export const offlineGuidance: Record<string, string> = Object.fromEntries(
  Object.entries(offlineHelplines).map(([cat, data]) => [cat, data.guidance])
);
