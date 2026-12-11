import React from 'react';
import { Lightbulb, MapPin, AlertCircle, Zap } from 'lucide-react';
import { UNDERSERVED_AREAS } from '../data/stations';

export default function Recommendations({ setActiveTab }) {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            New Charging Infrastructure Recommendations
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Priority locations identified from low accessibility scores and highway/urban demand gaps.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('finder')}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
        >
          <MapPin className="h-4 w-4" />
          Inspect Existing Map
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {UNDERSERVED_AREAS.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                    item.priority === 'High Priority'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  <AlertCircle className="h-3.5 w-3.5" />
                  {item.priority}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Score: <strong className="text-white">{item.accessibilityScore}/100</strong>
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">{item.area}</h2>
                <p className="text-xs text-slate-400">{item.city} • Currently {item.currentStations} station tracked</p>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                  <Lightbulb className="h-3.5 w-3.5" />
                  Recommended Installation Site
                </p>
                <p className="text-sm font-medium text-white">{item.suggestedSite}</p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{item.reason}</p>
            </div>

            <div className="border-t border-slate-800 pt-3 flex items-center justify-between text-xs text-slate-400">
              <span>Suggested Unit:</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                <Zap className="h-3.5 w-3.5" />
                60 kW Dual-Gun CCS2
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}