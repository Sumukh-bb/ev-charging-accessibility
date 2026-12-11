import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './components/Dashboard';
import StationFinder from './components/StationFinder';
import Accessibility from './components/Accessibility';
import Recommendations from './components/Recommendations';
import About from './pages/About';
import { STATIONS_DATA } from './data/stations';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const availableCount = STATIONS_DATA.filter((s) => s.status === 'Available').length;

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {activeTab === 'home' && (
          <Home
            setActiveTab={setActiveTab}
            stationsCount={STATIONS_DATA.length}
            availableCount={availableCount}
          />
        )}

        {activeTab === 'dashboard' && <Dashboard stations={STATIONS_DATA} />}

        {activeTab === 'finder' && <StationFinder stations={STATIONS_DATA} />}

        {activeTab === 'analysis' && (
          <Accessibility stations={STATIONS_DATA} mode="analysis" />
        )}

        {activeTab === 'compare' && (
          <Accessibility stations={STATIONS_DATA} mode="compare" />
        )}

        {activeTab === 'recommendations' && (
          <Recommendations setActiveTab={setActiveTab} />
        )}

        {activeTab === 'about' && <About />}
      </main>
    </div>
  );
}