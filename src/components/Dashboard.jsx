import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from 'recharts';
import { Zap, CheckCircle2, XCircle, Gauge, Info } from 'lucide-react';

export default function Dashboard({ stations }) {
  const totalStations = stations.length;
  const availableStations = stations.filter((s) => s.status === 'Available').length;
  const occupiedStations = stations.filter((s) => s.status === 'Occupied').length;
  const avgAccessibility = Math.round(
    stations.reduce((sum, s) => sum + s.accessibilityScore, 0) / totalStations
  );

  // Data for Stations & Accessibility by Area
  const areaChartData = stations.map((s) => ({
    name: s.area,
    ports: s.totalPorts,
    available: s.availablePorts,
    score: s.accessibilityScore,
  }));

  // Data for Available vs Occupied Ports
  const totalPorts = stations.reduce((sum, s) => sum + s.totalPorts, 0);
  const openPorts = stations.reduce((sum, s) => sum + s.availablePorts, 0);
  const busyPorts = totalPorts - openPorts;

  const availabilityPieData = [
    { name: 'Available Ports', value: openPorts },
    { name: 'Occupied Ports', value: busyPorts },
  ];

  // Data for Charging Speed Distribution
  const speedGroups = [
    {
      category: 'AC Slow/Med (≤22 kW)',
      count: stations.filter((s) => s.speedKw <= 22).length,
    },
    {
      category: 'DC Standard (30–50 kW)',
      count: stations.filter((s) => s.speedKw > 22 && s.speedKw <= 50).length,
    },
    {
      category: 'DC Fast / Ultra (60+ kW)',
      count: stations.filter((s) => s.speedKw >= 60).length,
    },
  ];

  const PIE_COLORS = ['#10b981', '#ef4444'];

  return (
    <div className="space-y-8 pb-12">
      {/* Header + Demo Data Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            EV Infrastructure Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Overview of charging station capacity, port status, and regional accessibility.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-300">
          <Info className="h-4 w-4 shrink-0" />
          <span>Sample / Demonstration Dataset</span>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Total Stations
            </span>
            <Zap className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="mt-3 text-3xl font-bold text-white">{totalStations}</p>
          <p className="mt-1 text-xs text-slate-400">{totalPorts} total charging ports</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Available Stations
            </span>
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="mt-3 text-3xl font-bold text-emerald-400">{availableStations}</p>
          <p className="mt-1 text-xs text-slate-400">{openPorts} open ports ready</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Occupied Stations
            </span>
            <XCircle className="h-5 w-5 text-rose-400" />
          </div>
          <p className="mt-3 text-3xl font-bold text-rose-400">{occupiedStations}</p>
          <p className="mt-1 text-xs text-slate-400">{busyPorts} ports currently in use</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Avg Accessibility
            </span>
            <Gauge className="h-5 w-5 text-sky-400" />
          </div>
          <p className="mt-3 text-3xl font-bold text-white">{avgAccessibility} / 100</p>
          <p className="mt-1 text-xs text-slate-400">Across tracked corridors</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Area-wise Ports Bar Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0d1424] p-6">
          <h2 className="text-base font-semibold text-white">
            Charging Ports by Area (Total vs. Available)
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            Comparison of installed capacity and open ports across locations
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={areaChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#f8fafc',
                  }}
                />
                <Legend />
                <Bar dataKey="ports" name="Total Ports" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                <Bar dataKey="available" name="Available Ports" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Port Availability Pie Chart */}
        <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6">
          <h2 className="text-base font-semibold text-white">Port Availability Split</h2>
          <p className="text-xs text-slate-400 mb-4">
            Simulated snapshot of occupied vs. available ports
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={availabilityPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {availabilityPieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#f8fafc',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2: Charging Speed Distribution */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6">
        <h2 className="text-base font-semibold text-white">Charging Speed Distribution</h2>
        <p className="text-xs text-slate-400 mb-4">
          Number of stations grouped by power output tier (kW)
        </p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={speedGroups} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" stroke="#94a3b8" fontSize={12} allowDecimals={false} />
              <YAxis type="category" dataKey="category" stroke="#94a3b8" fontSize={12} width={170} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                }}
              />
              <Bar dataKey="count" name="Stations" fill="#10b981" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}