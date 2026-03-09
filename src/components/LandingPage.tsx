import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight, Shield, Zap, BarChart3, Map as MapIcon, Play, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  const demoRef = useRef<HTMLDivElement>(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
        <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200 group-hover:scale-105 transition-transform">
              <Globe className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">Urban Pulse</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-10 text-sm font-semibold text-slate-500">
            <a href="#platform" className="hover:text-emerald-600 transition-colors relative group">
              Platform
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#solutions" className="hover:text-emerald-600 transition-colors relative group">
              Solutions
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#data" className="hover:text-emerald-600 transition-colors relative group">
              Data
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </a>
            <a href="#pricing" className="hover:text-emerald-600 transition-colors relative group">
              Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={scrollToDemo}
              className="hidden md:block text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Learn More
            </button>
            <button 
              onClick={onEnter}
              className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Launch App
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-40 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Next-Gen Real Estate Intelligence
            </div>
            <h1 className="text-3xl md:text-[3.5rem] font-extrabold tracking-tight leading-[1.05] mb-8 text-slate-900">
              Decode the Pulse of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">London's</span> Market.
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-12 max-w-lg">
              Urban Pulse combines real-time urban data with AI-driven opportunity scoring to help you find the next high-growth investment zone.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={onEnter}
                className="px-10 py-5 bg-emerald-500 text-white rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-2xl shadow-emerald-200/50 flex items-center justify-center gap-3 group hover:scale-[1.02] active:scale-[0.98]"
              >
                Get Started Free
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={22} />
              </button>
              <button 
                onClick={scrollToDemo}
                className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl font-bold text-lg hover:bg-slate-50 hover:border-slate-200 transition-all flex items-center justify-center gap-3 shadow-lg shadow-slate-100/50"
              >
                <Play className="text-emerald-500 fill-emerald-500" size={20} />
                View Demo
              </button>
            </div>
            
            <div className="mt-16 flex flex-wrap items-center gap-8 grayscale opacity-40">
              <div className="font-bold text-slate-400 text-xs tracking-[0.2em] w-full mb-2">TRUSTED BY INDUSTRY LEADERS</div>
              <div className="text-2xl font-black tracking-tighter">METRO</div>
              <div className="text-2xl font-black tracking-tighter">URBANIST</div>
              <div className="text-2xl font-black tracking-tighter">CAPITAL</div>
              <div className="text-2xl font-black tracking-tighter">ESTATE</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative perspective-1000 hidden lg:block"
          >
            <div className="relative z-10 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-[3rem] p-4 border border-white/50 backdrop-blur-sm shadow-2xl">
              <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-2 overflow-hidden ring-1 ring-slate-200/50">
                <img 
                  src="https://picsum.photos/seed/london-map/1200/800" 
                  alt="Dashboard Preview" 
                  className="rounded-[2.2rem] w-full h-auto transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 flex items-center gap-5 z-20"
              >
                <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 shadow-inner">
                  <BarChart3 size={28} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Growth Index</div>
                  <div className="text-3xl font-black text-slate-900">+14.2%</div>
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -top-10 -right-4 bg-white p-5 rounded-3xl shadow-2xl border border-slate-100 flex items-center gap-4 z-20"
              >
                <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                  <MapIcon size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-0.5">Coverage</div>
                  <div className="text-xl font-bold text-slate-900">32 Boroughs</div>
                </div>
              </motion.div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-emerald-400/20 via-blue-500/10 to-purple-500/20 rounded-full blur-[100px] -z-10 opacity-60"></div>
          </motion.div>
        </div>
      </main>

      {/* Demo Section */}
      <section ref={demoRef} id="demo" className="relative py-32 overflow-hidden bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Experience Market <br /> Intelligence in Action.</h2>
              <div className="space-y-6">
                {[
                  { title: "Real-time Borough Analytics", desc: "Instantly fetch and compare metrics across all 32 London boroughs." },
                  { title: "AI-Powered Opportunity Scoring", desc: "Our neural network evaluates 50+ factors to pinpoint investment gems." },
                  { title: "Dynamic Heatmap Visualization", desc: "Interact with live data maps that reflect current property trends." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="mt-1">
                      <CheckCircle2 className="text-emerald-500 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={onEnter}
                className="mt-12 px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center gap-3 shadow-xl shadow-emerald-500/20"
              >
                Launch Enterprise Demo
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-slate-900 rounded-[2rem] p-4 border border-slate-800 shadow-2xl">
                <div className="aspect-video rounded-2xl overflow-hidden bg-slate-800 relative">
                  <img 
                    src="https://picsum.photos/seed/demo-ui/1200/800" 
                    alt="Demo Interface" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button 
                      onClick={onEnter}
                      className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 hover:scale-110 transition-transform group/play"
                    >
                      <Play className="text-white fill-white ml-1 group-hover/play:text-emerald-400 group-hover/play:fill-emerald-400 transition-colors" size={32} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 blur-[120px]"></div>
      </section>

      {/* Features */}
      <section id="solutions" className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-slate-900">Wealth creation through data.</h2>
            <p className="text-slate-500 text-lg leading-relaxed">We aggregate millions of data points to give you a competitive edge in London's fast-moving property landscape.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: MapIcon, 
                title: 'Opportunity Mapping', 
                desc: 'Visualize high-yield zones with our proprietary opportunity scoring algorithm.',
                color: 'emerald'
              },
              { 
                icon: Shield, 
                title: 'Risk Assessment', 
                desc: 'Evaluate climate resilience, mobility, and demand strength for every borough.',
                color: 'blue'
              },
              { 
                icon: BarChart3, 
                title: 'AI Insights', 
                desc: 'Get instant, data-driven investment verdicts powered by advanced urban intelligence.',
                color: 'purple'
              }
            ].map((feature, idx) => (
              <div key={idx} className="group bg-white p-12 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className={`w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="text-slate-900" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed text-lg">{feature.desc}</p>
                <div className="mt-8 flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:gap-4 transition-all opacity-0 group-hover:opacity-100">
                  Explore Feature <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-20 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Globe className="text-white" size={18} />
                </div>
                <span className="text-xl font-bold tracking-tight">Urban Pulse</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed mb-8">
                The world's first urban intelligence platform designed for the modern real estate investor. Data driven, AI powered.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-full hover:bg-emerald-500 hover:text-white transition-colors cursor-pointer flex items-center justify-center">
                  <Globe size={18} />
                </div>
                <div className="w-10 h-10 bg-slate-100 rounded-full hover:bg-emerald-500 hover:text-white transition-colors cursor-pointer flex items-center justify-center">
                  <Globe size={18} />
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-slate-900 uppercase tracking-widest text-xs">Resources</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Methodology</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Market Reports</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-slate-900 uppercase tracking-widest text-xs">Company</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Legal</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-slate-400">
              © 2026 Urban Pulse Intelligence. All rights reserved.
            </div>
            <div className="flex gap-8 text-sm text-slate-400 font-medium">
              <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
