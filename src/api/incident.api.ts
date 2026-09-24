import api from './axios';
import type { Incident, Location } from '../types';

export async function createIncident(rawDescription: string, location?: Location, language?: string) {
  const response = await api.post<{ incident: Incident }>('/incidents', {
    rawDescription,
    location,
    language,
  });
  return response.data.incident;
}

export async function getIncidentByTrackingId(trackingId: string) {
  const response = await api.get<{ incident: Incident }>(`/incidents/${trackingId}`);
  return response.data.incident;
}

export async function getUserIncidents() {
  const response = await api.get<{ incidents: Incident[] }>('/incidents');
  return response.data.incidents;
}