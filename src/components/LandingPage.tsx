import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight, Shield, Zap, BarChart3, Map as MapIcon } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Globe className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight">Urban Pulse</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-emerald-600 transition-colors">Platform</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">Solutions</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">Data</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">Pricing</a>
        </div>
        <button 
          onClick={onEnter}
          className="px-5 py-2.5 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
        >
          Launch App
        </button>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} />
              Next-Gen Real Estate Intelligence
            </div>
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
              Decode the Pulse of <span className="text-emerald-500">London's</span> Market.
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 max-w-lg">
              Urban Pulse combines real-time urban data with AI-driven opportunity scoring to help you find the next high-growth investment zone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onEnter}
                className="px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-2 group"
              >
                Get Started Free
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
                View Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 grayscale opacity-50">
              <div className="font-bold text-slate-400">TRUSTED BY</div>
              <div className="text-xl font-black tracking-tighter">METRO</div>
              <div className="text-xl font-black tracking-tighter">URBANIST</div>
              <div className="text-xl font-black tracking-tighter">CAPITAL</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-4">
              <img 
                src="https://picsum.photos/seed/london-map/1200/800" 
                alt="Dashboard Preview" 
                className="rounded-[2rem] w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                  <BarChart3 size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Growth Index</div>
                  <div className="text-2xl font-bold text-slate-900">+12.4%</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </main>

      {/* Features */}
      <section className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Everything you need to master the market.</h2>
            <p className="text-slate-500 text-lg">We aggregate millions of data points to give you a competitive edge in London's fast-moving property landscape.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: MapIcon, 
                title: 'Opportunity Mapping', 
                desc: 'Visualize high-yield zones with our proprietary opportunity scoring algorithm.' 
              },
              { 
                icon: Shield, 
                title: 'Risk Assessment', 
                desc: 'Evaluate climate resilience, mobility, and demand strength for every borough.' 
              },
              { 
                icon: BarChart3, 
                title: 'AI Insights', 
                desc: 'Get instant, data-driven investment verdicts powered by advanced urban intelligence.' 
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <Globe className="text-white" size={14} />
            </div>
            <span className="font-bold">Urban Pulse</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Cookie Policy</a>
          </div>
          <div className="text-sm text-slate-400">
            © 2026 Urban Pulse Intelligence. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
