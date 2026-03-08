import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Users, MapPin, Activity, ShieldAlert, Home, X } from 'lucide-react';
import { BoroughData } from '../types';

interface InsightPanelProps {
  borough: BoroughData | null;
  onClose: () => void;
}

export default function InsightPanel({ borough, onClose }: InsightPanelProps) {
  if (!borough) return null;

  const stats = [
    { label: 'Opportunity Score', value: borough.opportunity_score, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Demand Strength', value: borough.demand_score, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Price Growth', value: `${borough.price_growth}%`, icon: Activity, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Mobility Score', value: borough.mobility_score, icon: MapPin, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Climate Risk', value: borough.climate_risk, icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-500/10' },
    { label: 'Property Count', value: borough.property_count, icon: Home, color: 'text-slate-400 dark:text-zinc-400', bg: 'bg-slate-100 dark:bg-zinc-900' },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 h-full w-full md:w-96 bg-white border-l border-slate-200 z-[2000] shadow-2xl p-6 overflow-y-auto custom-scrollbar transition-colors duration-300"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{borough.borough}</h2>
            <p className="text-slate-500 text-sm">Borough Intelligence Report</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                  <stat.icon size={18} />
                </div>
                <span className="text-sm text-slate-500 font-medium">{stat.label}</span>
              </div>
              <span className="text-lg font-bold text-slate-900">{stat.value}</span>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
            <h4 className="text-emerald-600 text-xs font-bold uppercase tracking-wider mb-2">Investment Verdict</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {borough.opportunity_score >= 80 
                ? "Strong Buy. High growth potential driven by infrastructure improvements and rising demand."
                : borough.opportunity_score >= 70
                ? "Hold. Stable market with moderate upside. Monitor transaction volumes closely."
                : "Watch. Higher risk profile. Look for specific micro-market opportunities."}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
