import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, Navigation, Crosshair, Search } from 'lucide-react';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const customIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-cyan.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function LocationUpdater({ position }: { position: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 15, {
        duration: 2
      });
    }
  }, [position, map]);
  return null;
}

export function OmegaLocus({ query }: { query?: string }) {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Géolocalisation non supportée par ce navigateur.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
        setLoading(false);
      },
      (err) => {
        setError(`Erreur de localisation: ${err.message}`);
        // Fallback to Port-au-Prince, Haiti if location fails
        setPosition([18.53917, -72.335]);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);

  return (
    <div className="w-full h-[400px] bg-black border border-neon-cyan/30 rounded-2xl overflow-hidden relative shadow-[0_0_30px_rgba(6,182,212,0.15)] my-6 group">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 right-0 bg-black/80 backdrop-blur-md border-b border-neon-cyan/30 p-3 z-[400] flex items-center justify-between">
        <div className="flex items-center gap-2 text-neon-cyan font-mono text-xs font-bold uppercase tracking-widest">
          <Crosshair size={14} className="animate-pulse" />
          <span>OMEGA LOCUS :: {query ? `RECHERCHE: ${query}` : "SYNCHRONISATION SPATIALE"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="text-[10px] text-red-500 font-mono font-bold">LIVE</span>
        </div>
      </div>

      {loading ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-black">
          <div className="w-12 h-12 rounded-full border-2 border-neon-cyan border-t-transparent animate-spin" />
          <span className="text-neon-cyan font-mono text-xs uppercase tracking-widest animate-pulse">Acquisition des coordonnées...</span>
        </div>
      ) : (
        <MapContainer 
          center={position || [18.53917, -72.335]} 
          zoom={13} 
          style={{ width: '100%', height: '100%', background: '#000' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {position && (
            <>
              <LocationUpdater position={position} />
              <Marker position={position} icon={customIcon}>
                <Popup className="custom-popup">
                  <div className="font-mono text-xs font-bold text-black">
                    VOTRE POSITION EXACTE<br/>
                    <span className="text-gray-500">{position[0].toFixed(4)}, {position[1].toFixed(4)}</span>
                  </div>
                </Popup>
              </Marker>
            </>
          )}
        </MapContainer>
      )}

      {/* Footer Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 z-[400] pointer-events-none">
        <div className="flex justify-between items-end">
          <div className="text-[10px] font-mono text-neon-cyan/70 uppercase tracking-widest">
            {position ? `LAT: ${position[0].toFixed(6)} | LNG: ${position[1].toFixed(6)}` : "COORDONNÉES INCONNUES"}
          </div>
          <div className="text-[10px] font-mono text-neon-violet/70 uppercase tracking-widest">
            RÉSOLUTION: 1M
          </div>
        </div>
      </div>
    </div>
  );
}
