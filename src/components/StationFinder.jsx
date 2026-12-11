import React, { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Search,
  MapPin,
  Zap,
  Navigation,
  LocateFixed,
  SlidersHorizontal,
  ExternalLink,
} from 'lucide-react';

// Fix default Leaflet marker icon paths in Vite/React builds
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Haversine formula to compute distance in km between two lat/lng points
function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return +(R * c).toFixed(1);
}

// Helper component to smoothly pan/zoom map when selected station changes
function MapController({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom, { animate: true });
  return null;
}

export default function StationFinder({ stations }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedStation, setSelectedStation] = useState(stations[0]);
  // Default reference point: Bengaluru city center (can be updated via GPS button)
  const [userCoords, setUserCoords] = useState({ lat: 12.9716, lng: 77.5946, label: 'Bengaluru Center' });
  const [locating, setLocating] = useState(false);

  const cities = ['All', ...new Set(stations.map((s) => s.city))];

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: 'Your Live GPS Location',
        });
        setLocating(false);
      },
      () => {
        alert('Location access was blocked or unavailable. Using default city reference.');
        setLocating(false);
      }
    );
  };

  const filteredStations = useMemo(() => {
    return stations
      .map((station) => ({
        ...station,
        distanceKm: getDistanceKm(userCoords.lat, userCoords.lng, station.lat, station.lng),
      }))
      .filter((station) => {
        const matchesCity = cityFilter === 'All' || station.city === cityFilter;
        const matchesStatus = statusFilter === 'All' || station.status === statusFilter;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          station.name.toLowerCase().includes(q) ||
          station.area.toLowerCase().includes(q) ||
          station.city.toLowerCase().includes(q) ||
          station.connectorType.toLowerCase().includes(q);
        return matchesCity && matchesStatus && matchesSearch;
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [stations, searchQuery, cityFilter, statusFilter, userCoords]);

  const activeMapCenter = selectedStation
    ? [selectedStation.lat, selectedStation.lng]
    : [userCoords.lat, userCoords.lng];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Smart EV Charging Station Finder
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Search stations by city or connector, compare distance, and inspect locations on the map.
          </p>
        </div>

        <button
          onClick={handleUseMyLocation}
          disabled={locating}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-colors cursor-pointer"
        >
          <LocateFixed className="h-4 w-4" />
          {locating ? 'Detecting GPS...' : `Reference: ${userCoords.label}`}
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-800 bg-[#0d1424] p-4 md:grid-cols-4">
        <div className="relative md:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by station name, area, city, or CCS2..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="relative">
          <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/90 py-2.5 pl-10 pr-4 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Cities' : c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available Only</option>
            <option value="Occupied">Occupied Only</option>
          </select>
        </div>
      </div>

      {/* Main Split View: Station List + Interactive Leaflet Map */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Station Cards */}
        <div className="lg:col-span-5 space-y-3 max-h-[560px] overflow-y-auto pr-1">
          {filteredStations.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-8 text-center text-sm text-slate-400">
              No charging stations match your search filters.
            </div>
          ) : (
            filteredStations.map((station) => {
              const isSelected = selectedStation?.id === station.id;
              const isAvailable = station.status === 'Available';
              return (
                <div
                  key={station.id}
                  onClick={() => setSelectedStation(station)}
                  className={`rounded-2xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-slate-800 bg-[#0d1424] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-white">{station.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        {station.address}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        isAvailable
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {station.status} ({station.availablePorts}/{station.totalPorts})
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <Zap className="h-3.5 w-3.5" />
                      {station.speedKw} kW • {station.connectorType}
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">{station.distanceKm} km away</span>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        Navigate
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Interactive OpenStreetMap */}
        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1424] h-[420px] lg:h-[560px]">
          <MapContainer
            center={activeMapCenter}
            zoom={12}
            scrollWheelZoom={true}
            className="h-full w-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapController center={activeMapCenter} zoom={13} />

            {filteredStations.map((station) => (
              <Marker
                key={station.id}
                position={[station.lat, station.lng]}
                eventHandlers={{
                  click: () => setSelectedStation(station),
                }}
              >
                <Popup>
                  <div className="text-slate-900 space-y-1">
                    <p className="font-bold text-sm">{station.name}</p>
                    <p className="text-xs text-slate-600">{station.address}</p>
                    <p className="text-xs font-medium">
                      Speed: {station.speedKw} kW ({station.connectorType})
                    </p>
                    <p className="text-xs">
                      Status: <strong>{station.status}</strong> ({station.availablePorts}/
                      {station.totalPorts} ports open)
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}