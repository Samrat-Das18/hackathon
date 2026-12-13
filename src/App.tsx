import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import Dashboard from '@/pages/Dashboard';
import SatelliteAnalysis from '@/pages/SatelliteAnalysis';
import Analytics from '@/pages/Analytics';
import Recommendations from '@/pages/Recommendations';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="lg:pl-64">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="mx-auto max-w-7xl p-4 sm:p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analysis" element={<SatelliteAnalysis />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/recommendations" element={<Recommendations />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
