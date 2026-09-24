export type Category =
  | 'medical' | 'police' | 'fire' | 'women_helpline' | 'child_abuse'
  | 'cybercrime' | 'domestic_violence' | 'disaster' | 'anti_poison'
  | 'railway' | 'road_accident' | 'mental_health' | 'senior_citizen'
  | 'document_loss' | 'missing_person' | 'other';
export type UrgencyScore = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type IncidentStatus = 'filed' | 'reviewing' | 'dispatched' | 'resolved';

export interface ExtractedDetails {
  suspectInfo: string;
  stolenAssets: string;
  victimStatus: string;
}

export interface Location {
  lat: number | null;
  lng: number | null;
  address: string;
}

export interface Incident {
  _id: string;
  userId: string | null;
  trackingNumber: string;
  rawDescription: string;
  category: Category;
  urgencyScore: UrgencyScore;
  extractedDetails: ExtractedDetails;
  assignedHelpline: string;
  actionSteps: string[];
  location: Location;
  status: IncidentStatus;
  language?: string;
  createdAt: string;
}

export interface User {
  _id: string;
  googleId: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export interface Station {
  name: string;
  type: 'police' | 'hospital' | 'rescue';
  lat: number;
  lng: number;
  address: string;
  phone: string;
  distanceKm?: number;
}