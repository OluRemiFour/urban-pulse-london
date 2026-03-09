import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart3, PieChart, Activity } from 'lucide-react';
import { BoroughData } from '../types';

interface MarketCapProps {
  boroughs: BoroughData[];
}

export default function MarketCap({ boroughs }: MarketCapProps) {
  // Sort boroughs by property count as a proxy for market size
  const sortedBoroughs = [...boroughs].sort((a, b) => b.property_count - a.property_count);
  
  const totalProperties = boroughs.reduce((acc, b) => acc + b.property_count, 0);
  const avgGrowth = boroughs.length > 0 
    ? (boroughs.reduce((acc, b) => acc + b.price_growth, 0) / boroughs.length).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Market Capitalization</h2>
          <p className="text-slate-500 mt-1">London real estate market size and valuation trends by borough.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Volume', value: totalProperties.toLocaleString(), icon: Activity, color: 'text-blue-500' },
          { label: 'Avg. Growth', value: `${avgGrowth}%`, icon: TrendingUp, color: 'text-emerald-500' },
          { label: 'Market Cap Index', value: 'High', icon: PieChart, color: 'text-amber-500' },
          { label: 'Boroughs Tracked', value: boroughs.length, icon: BarChart3, color: 'text-purple-500' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <stat.icon size={18} className={stat.color} />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{stat.label}</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="text-sm font-bold text-slate-900">Borough Market Size (by Property Count)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Borough</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Active Listings</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Avg. Price</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Market Share</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Growth Rate</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Risk Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedBoroughs.map((b, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{b.borough}</td>
                  <td className="px-6 py-4 text-slate-600">{b.property_count.toLocaleString()}</td>
                  <td className="px-6 py-4 text-slate-600 font-mono text-xs">
                    £{Math.round(b.avg_price || 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full" 
                          style={{ width: `${(b.property_count / totalProperties) * 500}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-slate-400">{((b.property_count / totalProperties) * 100).toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-emerald-600 font-bold">+{b.price_growth}%</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      b.climate_risk === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                      b.climate_risk === 'Medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {b.climate_risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
