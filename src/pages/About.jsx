import React from 'react';
import { BookOpen, Cpu, Target, Database } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">About This Project</h1>
        <p className="text-sm text-slate-400 mt-1">
          Engineering project overview, methodology, technology stack, and data transparency note.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <Target className="h-5 w-5" />
            <h2>Project Objectives</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
            <li>Help EV drivers locate nearby charging stations with connector and speed details.</li>
            <li>Visualize station distribution and port availability through interactive charts.</li>
            <li>Quantify regional charging accessibility using a transparent scoring model.</li>
            <li>Identify underserved urban and highway corridors needing new EV chargers.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <Cpu className="h-5 w-5" />
            <h2>Technologies Used</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
            <li><strong>Frontend Framework:</strong> React.js (built with Vite)</li>
            <li><strong>Styling & Responsive UI:</strong> Tailwind CSS & Lucide Icons</li>
            <li><strong>Interactive Maps:</strong> Leaflet & React-Leaflet with OpenStreetMap</li>
            <li><strong>Data Visualization:</strong> Recharts (Bar & Donut Charts)</li>
            <li><strong>Deployment:</strong> GitHub & Vercel Cloud Hosting</li>
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 space-y-2">
        <div className="flex items-center gap-2 text-amber-300 font-semibold">
          <Database className="h-5 w-5" />
          <h2>Data Source & Demonstration Note</h2>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">
          Map tiles and geographic coordinates are powered by <strong>OpenStreetMap</strong>. Because live commercial charger telemetry requires private operator API keys, station port counts and real-time availability values in this version use a structured <strong>sample/demonstration dataset</strong> designed for academic evaluation.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0d1424] p-6 space-y-2">
        <div className="flex items-center gap-2 text-emerald-400 font-semibold">
          <BookOpen className="h-5 w-5" />
          <h2>Expected Outcomes</h2>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          By combining driver-focused station discovery with planner-focused accessibility scoring, this system demonstrates how spatial data and clean dashboards can reduce EV range anxiety and guide smarter infrastructure investment.
        </p>
      </div>
    </div>
  );
}