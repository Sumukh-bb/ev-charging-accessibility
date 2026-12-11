import React from 'react';
import { Zap, MapPin, BarChart3, Compass, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Home({ setActiveTab, stationsCount, availableCount }) {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-[#0f1d2e] via-[#0b1320] to-[#081b16] px-6 py-12 sm:px-10 lg:py-16">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <Zap className="h-3.5 w-3.5" />
            Smart EV Infrastructure & Accessibility Platform
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">
            EV Charging Accessibility Analysis &{' '}
            <span className="text-emerald-400">Smart Station Finder</span>
          </h1>

          <p className="text-base text-slate-300 sm:text-lg leading-relaxed">
            Locate nearby EV charging points on an interactive map, inspect connector speeds and
            port availability, analyze regional charging gaps, and identify priority locations for
            new charging infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab('finder')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              <MapPin className="h-4 w-4" />
              Search Charging Stations
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white hover:border-emerald-500/50 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <BarChart3 className="h-4 w-4 text-emerald-400" />
              View Dashboard
            </button>
          </div>
        </div>

        {/* Quick Stats Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-slate-800/80 pt-8">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">Tracked Stations (Demo)</p>
            <p className="mt-1 text-2xl font-bold text-white">{stationsCount} Stations</p>
          </div>
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">Stations With Open Bays</p>
            <p className="mt-1 text-2xl font-bold text-emerald-400">{availableCount} Available</p>
          </div>
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">Mapping & Analytics</p>
            <p className="mt-1 text-2xl font-bold text-white">Leaflet + Recharts</p>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-white">What This Platform Does</h2>
          <p className="text-sm text-slate-400 mt-1">
            Built for EV drivers and urban infrastructure planners to evaluate charging access.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Smart Station Finder</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Filter stations by city, speed, or availability, view markers on OpenStreetMap, and
              check distance and connector types.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Accessibility Scoring</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Compare neighborhoods and highway corridors using clear accessibility metrics and
              interactive charts.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Expansion Recommendations</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Pinpoint underserved areas with low accessibility scores and view suggested sites for
              new chargers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}