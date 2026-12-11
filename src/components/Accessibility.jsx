import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts';
import { ShieldAlert, CheckCircle, AlertTriangle, ArrowLeftRight } from 'lucide-react';

export default function Accessibility({ stations, mode = 'analysis' }) {
  const [areaA, setAreaA] = useState(stations[0]?.id || 'EV-01');
  const [areaB, setAreaB] = useState(stations[stations.length - 1]?.id || 'EV-08');

  const stationA = stations.find((s) => s.id === areaA) || stations[0];
  const stationB = stations.find((s) => s.id === areaB) || stations[1];

  const getTier = (score) => {
    if (score >= 80) return { label: 'High Access', color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/30', bar: '#10b981' };
    if (score >= 60) return { label: 'Moderate Access', color: 'text-amber-300', bg: 'bg-amber-500/15 border-amber-500/30', bar: '#f59e0b' };
    return { label: 'Underserved / Low', color: 'text-rose-400', bg: 'bg-rose-500/15 border-rose-500/30', bar: '#ef4444' };
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          {mode === 'compare'
            ? 'Area-to-Area Charging Comparison'
            : 'EV Charging Accessibility Analysis'}
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Evaluating charging infrastructure coverage using port density, charging speed (kW), and open-bay availability.
        </p>
      </div>

      {/* Scoring Formula Explanation Card */}
      <div className="rounded-2xl border border-emerald-500/25 bg-[#0d1424] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
            Accessibility Scoring Criteria (0–100 Scale)
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Scores combine <strong>Port Capacity (40%)</strong>, <strong>Charging Power Speed in kW (35%)</strong>, and <strong>Current Open Bay Availability (25%)</strong>. Areas below 60 are flagged for infrastructure expansion.
          </p>
        </div>
        <div className="flex shrink-0 gap-3 text-xs">
          <span className="rounded-lg bg-emerald-500/15 px-3 py-1.5 text-emerald-300 font-medium">80+ High</span>
          <span className="rounded-lg bg-amber-500/15 px-3 py-1.5 text-amber-300 font-medium">60–79 Moderate</span>
          <span className="rounded-lg bg-rose-500/15 px-3 py-1.5 text-rose-300 font-medium">&lt;60 Low</span>
        </div>
      </div>

      {/* Side-by-Side Comparison Tool (Highlighted in Compare mode, also available in Analysis) */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-5">
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="h-5 w-5 text-emerald-400" />
          <h2 className="text-lg font-semibold text-white">Side-by-Side Location Comparison</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Select Location A</label>
            <select
              value={areaA}
              onChange={(e) => setAreaA(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            >
              {stations.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.area} ({s.city}) — {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Select Location B</label>
            <select
              value={areaB}
              onChange={(e) => setAreaB(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            >
              {stations.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.area} ({s.city}) — {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-2">
          {[stationA, stationB].map((st, idx) => {
            const tier = getTier(st.accessibilityScore);
            return (
              <div key={idx} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">{st.city} • {st.area}</span>
                    <h3 className="text-base font-bold text-white">{st.name}</h3>
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${tier.bg} ${tier.color}`}>
                    {st.accessibilityScore}/100
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 block">Speed</span>
                    <span className="text-white font-semibold">{st.speedKw} kW</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Open Ports</span>
                    <span className="text-emerald-400 font-semibold">{st.availablePorts} / {st.totalPorts}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Tier</span>
                    <span className={`font-semibold ${tier.color}`}>{tier.label}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Area-Wise Accessibility Bar Chart */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6">
        <h2 className="text-base font-semibold text-white">Area-Wise Accessibility Scores</h2>
        <p className="text-xs text-slate-400 mb-4">
          Green indicates strong coverage (80+), Amber moderate (60–79), and Red underserved corridors (&lt;60)
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stations}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="area" stroke="#94a3b8" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                }}
              />
              <Bar dataKey="accessibilityScore" name="Accessibility Score" radius={[6, 6, 0, 0]}>
                {stations.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={getTier(entry.accessibilityScore).bar} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0d1424]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400">
            <tr>
              <th className="px-5 py-3.5">Area / City</th>
              <th className="px-5 py-3.5">Station</th>
              <th className="px-5 py-3.5">Power</th>
              <th className="px-5 py-3.5">Ports</th>
              <th className="px-5 py-3.5">Score</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {[...stations]
              .sort((a, b) => a.accessibilityScore - b.accessibilityScore)
              .map((s) => {
                const tier = getTier(s.accessibilityScore);
                return (
                  <tr key={s.id} className="hover:bg-slate-900/40">
                    <td className="px-5 py-3.5 font-medium text-white">
                      {s.area} <span className="text-xs text-slate-400">({s.city})</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-300">{s.name}</td>
                    <td className="px-5 py-3.5 text-slate-300">{s.speedKw} kW</td>
                    <td className="px-5 py-3.5 text-slate-300">
                      {s.availablePorts}/{s.totalPorts}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-white">{s.accessibilityScore}/100</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${tier.bg} ${tier.color}`}>
                        {s.accessibilityScore >= 80 ? (
                          <CheckCircle className="h-3.5 w-3.5" />
                        ) : s.accessibilityScore >= 60 ? (
                          <AlertTriangle className="h-3.5 w-3.5" />
                        ) : (
                          <ShieldAlert className="h-3.5 w-3.5" />
                        )}
                        {tier.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}