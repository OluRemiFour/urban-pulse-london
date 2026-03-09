import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Menu, LayoutDashboard, Map as MapIcon, BarChart3, Settings as SettingsIcon, LogOut, Globe, Sun, Moon, X } from 'lucide-react';
import Map from './components/Map';
import InsightPanel from './components/InsightPanel';
import AIInsight from './components/AIInsight';
import Analytics from './components/Analytics';
import MarketCap from './components/MarketCap';
import Settings from './components/Settings';
import LandingPage from './components/LandingPage';
import { BoroughData } from './types';

export default function App() {
  const [boroughs, setBoroughs] = useState<BoroughData[]>([]);
  const [selectedBorough, setSelectedBorough] = useState<BoroughData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [view, setView] = useState<'landing' | 'dashboard' | 'market' | 'analytics' | 'settings'>('landing');

  useEffect(() => {
    fetch('/api/boroughs')
      .then(res => res.json())
      .then(data => {
        setBoroughs(data);
      })
      .catch(err => console.error('Error fetching boroughs:', err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    // Strictly enforce light mode
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
  }, []);

  const handleBoroughClick = (borough: BoroughData) => {
    setSelectedBorough(borough);
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white transition-colors duration-300">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-emerald-500 font-mono text-sm tracking-widest uppercase">Initializing Urban Pulse...</p>
        </div>
      </div>
    );
  }

  if (view === 'landing') {
    return <LandingPage onEnter={() => setView('dashboard')} />;
  }

  return (
    <div className="flex h-screen bg-white text-slate-900 overflow-hidden transition-colors duration-300">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-200 bg-slate-50 p-6 transition-colors duration-300">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Globe className="text-white" size={20} />
          </div>
          <a href="/" className="text-lg font-bold tracking-tight text-slate-900">Urban Pulse</a>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' as const },
            { icon: MapIcon, label: 'Market Map', id: 'market' as const },
            { icon: BarChart3, label: 'Analytics', id: 'analytics' as const },
            { icon: SettingsIcon, label: 'Settings', id: 'settings' as const },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                view === item.id
                  ? 'bg-emerald-500/10 text-emerald-600' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-200">
          <button 
            onClick={() => setView('landing')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Exit App</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 flex items-center justify-between px-8 bg-white/50 backdrop-blur-md z-10 transition-colors duration-300">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search boroughs, postcodes, or investment types..."
                className="w-full bg-slate-100 border border-slate-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors text-slate-900"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-slate-900 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="Profile" referrerPolicy="no-referrer" />
            </div>
            <button className="lg:hidden p-2 text-slate-500" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            {/* Mobile Navigation Drawer */}
            {isMobileMenuOpen && (
              <div className="fixed inset-0 bg-white z-20 flex flex-col p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold">Menu</h2>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-500">
                    <X size={24} />
                  </button>
                </div>
                <nav className="flex-1 space-y-2">
                  {[{ icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' as const },
                    { icon: MapIcon, label: 'Market Map', id: 'market' as const },
                    { icon: BarChart3, label: 'Analytics', id: 'analytics' as const },
                    { icon: SettingsIcon, label: 'Settings', id: 'settings' as const }].map(item => (
                    <button key={item.id} onClick={() => { setView(item.id); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-200">
                      <item.icon size={20} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>
                <button onClick={() => { setView('landing'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 mt-4">
                  <LogOut size={20} />
                  <span className="text-sm font-medium">Exit App</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Content Based on View */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar bg-white">
          {view === 'dashboard' && (
            <>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 tracking-tight">London Investment Intelligence</h2>
                  <p className="text-slate-500 mt-1">Real-time borough-level opportunity scoring powered by Urban Pulse AI.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-xs font-medium text-slate-500">
                    Last Updated: <span className="text-slate-900">Mar 07, 2026</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Map Section */}
                <div className="xl:col-span-2 h-[500px] bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-xl relative transition-colors duration-300">
                  <Map 
                    boroughs={boroughs} 
                    onBoroughClick={handleBoroughClick} 
                    selectedBorough={selectedBorough?.borough || null}
                  />
                </div>

                {/* AI and Quick Stats */}
                <div className="space-y-6">
                  <AIInsight borough={selectedBorough} />
                  
                  <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm transition-colors duration-300">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Market Overview</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="text-xs text-slate-500 mb-1">Avg. Growth</p>
                        <p className="text-xl font-bold text-emerald-500">+7.4%</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="text-xs text-slate-500 mb-1">Active Listings</p>
                        <p className="text-xl font-bold text-slate-900">42,850</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="text-xs text-slate-500 mb-1">Demand Index</p>
                        <p className="text-xl font-bold text-amber-500">High</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="text-xs text-slate-500 mb-1">Yield Avg.</p>
                        <p className="text-xl font-bold text-slate-900">4.2%</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-6 text-white shadow-lg">
                    <h3 className="text-xs font-bold uppercase tracking-widest opacity-60 mb-2">Pro Feature</h3>
                    <p className="text-lg font-bold leading-tight mb-4">Unlock climate resilience scores for all postcodes.</p>
                    <button className="w-full py-2 bg-white text-emerald-600 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors">
                      Upgrade to Pulse Pro
                    </button>
                  </div>
                </div>
              </div>

              {/* Analytics Section Preview */}
              <Analytics boroughs={boroughs} theme="light" />
            </>
          )}

          {view === 'market' && <MarketCap boroughs={boroughs} />}
          {view === 'analytics' && <Analytics boroughs={boroughs} theme="light" />}
          {view === 'settings' && <Settings />}
        </div>
      </main>

      {/* Side Detail Panel */}
      <InsightPanel 
        borough={selectedBorough} 
        onClose={() => setSelectedBorough(null)} 
      />
    </div>
  );
}
