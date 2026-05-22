import React, { useState } from 'react';
import { MapPin, Building, ShieldCheck, Users, ZoomIn, ZoomOut } from 'lucide-react';

interface LocationMarker {
  id: string;
  name: string;
  quarter: string;
  address: string;
  phone: string;
  propertiesCount: number;
  staffCount: number;
  coordinates: { x: number; y: number }; // Percentage offsets in SVG map
  type: 'head' | 'satellite' | 'project';
}

export default function MapMockup() {
  const [activeLocationId, setActiveLocationId] = useState<string>('loc-1');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const locations: LocationMarker[] = [
    {
      id: 'loc-1',
      name: 'Siège Social Plateau',
      quarter: 'Abidjan Plateau',
      address: 'Boulevard de la République, Immeuble Jeceda, 10ème Étage',
      phone: '+225 27 20 30 40 50',
      propertiesCount: 850,
      staffCount: 35,
      coordinates: { x: 50, y: 55 },
      type: 'head',
    },
    {
      id: 'loc-2',
      name: 'Bureau Riviera Assurance',
      quarter: 'Riviera 3 Cocody',
      address: 'Tranche 2, Avenue Hassan II, Face Complexe Sportif',
      phone: '+225 07 08 09 10 11',
      propertiesCount: 480,
      staffCount: 15,
      coordinates: { x: 68, y: 45 },
      type: 'satellite',
    },
    {
      id: 'loc-3',
      name: 'Bureau Satellite Yopougon',
      quarter: 'Yopougon Niangon',
      address: 'Boulevard Principal, Carrefour Selmer, Immeuble Caliel',
      phone: '+225 01 02 03 04 05',
      propertiesCount: 220,
      staffCount: 8,
      coordinates: { x: 30, y: 48 },
      type: 'satellite',
    },
  ];

  const activeLocation = locations.find((loc) => loc.id === activeLocationId) || locations[0];

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-md p-6 lg:p-8" id="presence-carte">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Text and Selector details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1.5 rounded-full inline-block">
              Notre Présence Locale
            </span>
            <h3 className="text-2xl lg:text-3xl font-bold text-primary tracking-tight font-sans">
              Proximité & Réactivité en Côte d'Ivoire
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Idéalement situés pour desservir au mieux nos propriétaires et locataires de prestige. Notre présence physique au cœur des pôles d'activité majeurs d'Abidjan garantit une diligence d'intervention inégalée.
            </p>
          </div>

          <div className="space-y-3">
            {locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveLocationId(loc.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                  activeLocationId === loc.id
                    ? 'border-primary bg-primary/5 shadow-xs translate-x-1'
                    : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`p-2 rounded-lg ${
                      activeLocationId === loc.id
                        ? 'bg-primary text-white animate-pulse'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary leading-tight">
                      {loc.name}
                    </h4>
                    <span className="text-xs text-gray-500">{loc.quarter}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-accent block">
                    {loc.propertiesCount} Biens
                  </span>
                  <span className="text-[10px] text-gray-400 block">Sous gestion</span>
                </div>
              </button>
            ))}
          </div>

          {/* Location Detailed Card */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {activeLocation.type === 'head' ? '★ Siège Central' : 'Bureau Régional'}
              </span>
              <span className="text-xs font-mono text-gray-400">
                100% Connecté & Sécurisé
              </span>
            </div>

            <p className="text-sm font-semibold text-primary">{activeLocation.address}</p>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-100/70">
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4 text-accent shrink-0" />
                <div>
                  <span className="text-[10px] text-gray-400 block leading-tight">Biens Gérés</span>
                  <span className="text-xs font-bold text-primary">{activeLocation.propertiesCount}+</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-accent shrink-0" />
                <div>
                  <span className="text-[10px] text-gray-400 block leading-tight">Admins Dédiés</span>
                  <span className="text-xs font-bold text-primary">{activeLocation.staffCount} Agents</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-gray-500">
              <span>Ligne Directe :</span>
              <span className="font-bold text-primary">{activeLocation.phone}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Map Area (SVG Coast Map of Abidjan / Cocody / Yopougon area) */}
        <div className="lg:col-span-7 h-[360px] sm:h-[450px] relative overflow-hidden bg-sky-50 rounded-3xl border border-blue-50">
          <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
            <button
              onClick={() => setZoomLevel(Math.min(zoomLevel + 0.2, 1.8))}
              className="p-2.5 bg-white hover:bg-gray-50 text-gray-600 rounded-xl shadow-md transition-all active:scale-95"
              aria-label="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              onClick={() => setZoomLevel(Math.max(zoomLevel - 0.2, 0.8))}
              className="p-2.5 bg-white hover:bg-gray-50 text-gray-600 rounded-xl shadow-md transition-all active:scale-95"
              aria-label="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
          </div>

          <div
            className="w-full h-full transition-transform duration-500 origin-center"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            {/* Custom stylized vector landscape matching Côte d'Ivoire lagoons */}
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full object-cover"
              style={{ background: '#E0F2FE' }} // Sky Lagoon Blue
            >
              {/* Landmass background (Abidjan Lagoon area layout) */}
              <path
                d="M 50 100 Q 200 80 320 120 T 480 140 T 700 80 L 800 60 L 800 240 Q 680 260 550 220 T 350 250 T 150 230 L 0 280 Z"
                fill="#F0FDF4" // Light Mint Green
                stroke="#BBF7D0"
                strokeWidth="2"
              />

              <path
                d="M 120 280 Q 250 260 380 290 T 580 300 T 780 270 L 800 270 L 800 500 L 0 500 Z"
                fill="#ECFDF5" // South Island Green
                stroke="#A7F3D0"
                strokeWidth="2"
              />

              {/* Ebony Lagoon water pathways */}
              <path
                d="M 0 250 Q 150 200 350 220 T 600 180 T 800 220 L 800 280 Q 600 250 380 260 T 150 230 L 0 280 Z"
                fill="#BAE6FD" // Lagoon Ebrié Blue
                stroke="#38BDF8"
                strokeWidth="1.5"
                opacity="0.8"
              />

              {/* Major Roads Grid */}
              <line x1="50" y1="50" x2="750" y2="450" stroke="#CBD5E1" strokeWidth="3" opacity="0.3" strokeDasharray="5,5" />
              <line x1="100" y1="450" x2="650" y2="50" stroke="#CBD5E1" strokeWidth="4" opacity="0.3" />
              <line x1="150" y1="200" x2="600" y2="280" stroke="#F1F5F9" strokeWidth="6" opacity="0.4" />
              <line x1="400" y1="50" x2="400" y2="450" stroke="#FFEDD5" strokeWidth="4" opacity="0.4" />

              {/* Lagoon Names texts */}
              <text x="50" y="45" fill="#94A3B8" fontSize="11" fontWeight="700" letterSpacing="2">A3 HIGHWAY</text>
              <text x="360" y="240" fill="#38BDF8" fontSize="12" fontWeight="600" fontStyle="italic">LAGOON ÉBRIÉ</text>
              <text x="580" y="470" fill="#94A3B8" fontSize="12" fontWeight="700" letterSpacing="2">GULF OF GUINEA</text>

              {/* District Area tags */}
              <text x="350" y="90" fill="#475569" fontSize="16" fontWeight="700" opacity="0.5">IVORY COAST</text>
              <text x="140" y="150" fill="#64748B" fontSize="13" fontWeight="600">Yopougon</text>
              <text x="480" y="160" fill="#64748B" fontSize="13" fontWeight="600">Plateau (C.B.D)</text>
              <text x="640" y="120" fill="#64748B" fontSize="13" fontWeight="600">Cocody / Riviera 3</text>
              <text x="620" y="340" fill="#64748B" fontSize="13" fontWeight="600">Marcory / Zone 4</text>

              {/* Pulse circle for highlight map elements */}
              {locations.map((loc) => (
                <g key={loc.id} className="cursor-pointer">
                  {/* Outer breathing pulse circle */}
                  <circle
                    cx={`${loc.coordinates.x}%`}
                    cy={`${loc.coordinates.y}%`}
                    r={activeLocationId === loc.id ? '22' : '12'}
                    className={`transition-all duration-300 ${
                      activeLocationId === loc.id
                        ? 'fill-accent/25 stroke-accent/40 animate-ping'
                        : 'fill-primary/10 stroke-primary/20 hover:fill-primary/20'
                    }`}
                  />

                  {/* Inner Solid Marker Circle */}
                  <circle
                    onClick={() => setActiveLocationId(loc.id)}
                    cx={`${loc.coordinates.x}%`}
                    cy={`${loc.coordinates.y}%`}
                    r={activeLocationId === loc.id ? '10' : '7'}
                    className={`transition-all duration-300 ${
                      activeLocationId === loc.id
                        ? 'fill-accent stroke-white stroke-2'
                        : 'fill-primary stroke-white stroke-2'
                    }`}
                  />

                  {/* Miniature flag text box under active marker */}
                  {activeLocationId === loc.id && (
                    <g transform={`translate(${(loc.coordinates.x / 100) * 800 - 60}, ${(loc.coordinates.y / 100) * 500 - 45})`}>
                      <rect width="120" height="26" rx="6" fill="#0B1A30" opacity="0.95" />
                      <text x="60" y="17" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                        {loc.name.replace('Bureau', '').replace('Siège Social', 'Siège')}
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </svg>
          </div>

          <div className="absolute bottom-4 left-4 glass-panel px-4 py-2.5 rounded-2xl flex items-center space-x-3 text-xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-primary font-bold">Plateforme de Gestion Temps Réel active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
