import api from './axios';
import type { Station } from '../types';

export async function getNearbyStations(lat: number, lng: number, category?: string) {
  const response = await api.get<{ stations: Station[] }>('/resources/nearby', {
    params: { lat, lng, category },
  });
  return response.data.stations;
}