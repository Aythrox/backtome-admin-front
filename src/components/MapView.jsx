import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '0.75rem'
};

const center = {
  lat: -33.0456, // Valparaiso default
  lng: -71.6203
};

// A dark mode map style
const darkModeStyle = [
  { elementType: "geometry", stylers: [{ color: "#1E293B" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1E293B" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#94A3B8" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#CBD5E1" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#94A3B8" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#0F172A" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#64748B" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#334155" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#1E293B" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#94A3B8" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0F172A" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#64748B" }] },
];

export default function MapView({ alerts }) {
  // Use import.meta.env for Vite
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  return (
    <div className="bg-[var(--color-brand-navy-light)] p-4 rounded-xl shadow-2xl border border-[var(--color-brand-navy-lighter)] h-[400px]">
      {mapsApiKey ? (
        <LoadScript googleMapsApiKey={mapsApiKey}>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={alerts.length > 0 ? { lat: alerts[0].latitude, lng: alerts[0].longitude } : center}
            zoom={12}
            options={{ styles: darkModeStyle, disableDefaultUI: true }}
          >
            {alerts.map(alert => (
              <Marker
                key={alert.alert_id}
                position={{ lat: alert.latitude, lng: alert.longitude }}
                label="!"
              />
            ))}
          </GoogleMap>
        </LoadScript>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-[var(--color-brand-slate)]">
          <p>Google Maps API Key not configured.</p>
          <p className="text-sm mt-2">Add VITE_GOOGLE_MAPS_API_KEY to your .env file.</p>
        </div>
      )}
    </div>
  );
}
