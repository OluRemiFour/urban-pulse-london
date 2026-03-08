import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { BoroughData } from '../types';

interface AIInsightProps {
  borough: BoroughData | null;
}

export default function AIInsight({ borough }: AIInsightProps) {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!borough) {
      setInsight('Select a borough on the map to generate AI-powered investment insights.');
      return;
    }

    const generateInsight = async () => {
      setLoading(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Generate a concise, professional investment insight (max 2 sentences) for the London borough of ${borough.borough}. 
          Data: Opportunity Score: ${borough.opportunity_score}, Demand: ${borough.demand_score}, Price Growth: ${borough.price_growth}%, Mobility: ${borough.mobility_score}.
          Focus on why it is or isn't a good investment right now.`,
          config: {
            systemInstruction: "You are a senior real estate investment analyst specializing in the London property market. Provide data-driven, professional insights.",
            temperature: 0.7,
          }
        });
        setInsight(response.text || 'Unable to generate insight at this time.');
      } catch (error) {
        console.error('AI Error:', error);
        setInsight(`${borough.borough} is showing ${borough.price_growth > 10 ? 'exceptional' : 'steady'} growth trends with a demand score of ${borough.demand_score}.`);
      } finally {
        setLoading(false);
      }
    };

    generateInsight();
  }, [borough]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 relative overflow-hidden shadow-sm transition-colors duration-300">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={48} className="text-emerald-500" />
      </div>
      
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={16} className="text-emerald-500" />
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">AI Intelligence Card</h3>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 text-slate-400">
          <Loader2 size={18} className="animate-spin" />
          <span className="text-sm italic">Analyzing market pulses...</span>
        </div>
      ) : (
        <p className="text-sm text-slate-700 leading-relaxed font-medium">
          {insight}
        </p>
      )}
    </div>
  );
}
