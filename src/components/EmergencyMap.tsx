import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import type { Station } from '../types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom SVG Icons for high visibility and reliable Leaflet rendering
const userLocationIcon = L.divIcon({
  className: 'custom-user-pin',
  html: `<div style="
    width: 28px; height: 28px; background: #f43f5e; border: 3px solid #ffffff; 
    border-radius: 50%; box-shadow: 0 0 15px rgba(244, 63, 94, 0.8);
    display: flex; align-items: center; justify-content: center; font-size: 14px; color: white;
  ">📍</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const policeIcon = L.divIcon({
  className: 'custom-police-pin',
  html: `<div style="
    width: 32px; height: 32px; background: #2563eb; border: 2.5px solid #ffffff; 
    border-radius: 50%; box-shadow: 0 4px 10px rgba(37, 99, 235, 0.5);
    display: flex; align-items: center; justify-content: center; font-size: 16px; color: white;
  ">👮</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const hospitalIcon = L.divIcon({
  className: 'custom-hospital-pin',
  html: `<div style="
    width: 32px; height: 32px; background: #059669; border: 2.5px solid #ffffff; 
    border-radius: 50%; box-shadow: 0 4px 10px rgba(5, 150, 105, 0.5);
    display: flex; align-items: center; justify-content: center; font-size: 16px; color: white;
  ">🏥</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const rescueIcon = L.divIcon({
  className: 'custom-rescue-pin',
  html: `<div style="
    width: 32px; height: 32px; background: #ea580c; border: 2.5px solid #ffffff; 
    border-radius: 50%; box-shadow: 0 4px 10px rgba(234, 88, 12, 0.5);
    display: flex; align-items: center; justify-content: center; font-size: 16px; color: white;
  ">🚒</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

function getStationIcon(type: string) {
  if (type === 'police') return policeIcon;
  if (type === 'rescue') return rescueIcon;
  return hospitalIcon;
}

interface EmergencyMapProps {
  centerLat: number;
  centerLng: number;
  stations: Station[];
}

function MapController({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) {
      map.setView([lat, lng], 13);
      const timer = setTimeout(() => {
        map.invalidateSize();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [lat, lng, map]);
  return null;
}

export default function EmergencyMap({ centerLat, centerLng, stations }: EmergencyMapProps) {
  const validLat = typeof centerLat === 'number' && !isNaN(centerLat) ? centerLat : 20.5937;
  const validLng = typeof centerLng === 'number' && !isNaN(centerLng) ? centerLng : 78.9629;

  return (
    <div className="w-full relative z-10 rounded-2xl overflow-hidden shadow-lg border border-slate-700/50" style={{ height: '380px' }}>
      <MapContainer
        center={[validLat, validLng]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <MapController lat={validLat} lng={validLng} />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* User Reported Location Marker */}
        <Marker position={[validLat, validLng]} icon={userLocationIcon}>
          <Popup>
            <div className="p-1 font-outfit text-xs text-slate-900">
              <strong className="text-red-600 font-bold block text-sm">📍 Your Reported Location</strong>
              <span>Emergency triage radius origin</span>
            </div>
          </Popup>
        </Marker>

        {/* Nearby Emergency Response Stations */}
        {stations.map((station, idx) => (
          <Marker
            key={idx}
            position={[station.lat, station.lng]}
            icon={getStationIcon(station.type)}
          >
            <Popup>
              <div className="p-1 font-outfit text-xs text-slate-900 min-w-[180px]">
                <strong className="block text-sm font-bold text-slate-900 mb-1">{station.name}</strong>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase text-white ${
                    station.type === 'police' ? 'bg-blue-600' : station.type === 'rescue' ? 'bg-orange-600' : 'bg-emerald-600'
                  }`}>
                    {station.type}
                  </span>
                  <span className="font-bold text-slate-700">
                    {station.distanceKm != null ? `${station.distanceKm.toFixed(1)} km away` : 'Nearby'}
                  </span>
                </div>
                <p className="text-slate-600 text-xs mb-2">{station.address}</p>
                <a
                  href={`tel:${station.phone || '112'}`}
                  className="inline-flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs no-underline shadow-sm"
                >
                  📞 Dial {station.phone || '112'}
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}