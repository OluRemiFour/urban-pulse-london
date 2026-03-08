import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BoroughData } from '../types';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

interface AnalyticsProps {
  boroughs: BoroughData[];
  theme: 'light' | 'dark';
}

export default function Analytics({ boroughs, theme }: AnalyticsProps) {
  const topGrowth = [...boroughs]
    .sort((a, b) => b.price_growth - a.price_growth)
    .slice(0, 5);

  const chartData = boroughs
    .sort((a, b) => b.opportunity_score - a.opportunity_score)
    .slice(0, 10)
    .map(b => ({
      name: b.borough,
      score: b.opportunity_score,
    }));

  const gridColor = theme === 'dark' ? '#333' : '#e2e8f0';
  const tickColor = theme === 'dark' ? '#71717a' : '#64748b';
  const tooltipBg = theme === 'dark' ? '#18181b' : '#ffffff';
  const tooltipBorder = theme === 'dark' ? '#3f3f46' : '#e2e8f0';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Top Growth Boroughs */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm transition-colors duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Top 5 Growth Zones</h3>
          <TrendingUp size={16} className="text-emerald-500" />
        </div>
        <div className="space-y-4">
          {topGrowth.map((b, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-300">0{idx + 1}</span>
                <span className="text-sm font-medium text-slate-900">{b.borough}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-600">
                <span className="text-sm font-bold">+{b.price_growth}%</span>
                <ArrowUpRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Opportunity Score Chart */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm transition-colors duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Top Opportunity Scores</h3>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={100} 
                tick={{ fill: tickColor, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, borderRadius: '8px' }}
                itemStyle={{ color: '#10b981', fontSize: '12px' }}
              />
              <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.score >= 80 ? '#10b981' : '#f59e0b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
