import React, { useRef } from 'react';
import { BrainCircuit, Clock, Layers, ArrowRight } from 'lucide-react';
import Button from './Button';
import { motion, useScroll, useTransform } from 'framer-motion';

const CompetitiveAdvantage: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [200, -200]);

  return (
    <section ref={ref} className="py-32 relative bg-brand-dark overflow-hidden">
      {/* Spotlight Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-brand-accent/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div style={{ y: yText }} className="text-center mb-24">
          <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-sm font-semibold text-brand-accent mb-4 tracking-wide uppercase shadow-lg">
            The DoubleTap Advantage
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Why We Convert More Leads</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Most "AI" solutions are just fancy voicemail. We built a fully autonomous agent designed for one thing: conversion.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          
          {/* Card 1 */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-[2rem] flex flex-col h-full min-h-[520px] hover:bg-white/[0.05] transition-all duration-500 group hover:-translate-y-2 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-500/30">
            <div className="p-8 flex-grow">
               <div className="inline-block px-3 py-1 bg-blue-500/10 rounded-lg text-blue-400 text-xs font-bold uppercase mb-6 tracking-wider">
                 Outcome: Higher Close Rates
               </div>
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(59,130,246,0.1)] border border-blue-500/20">
                <BrainCircuit size={30} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 leading-tight">Context-Aware Intelligence</h3>
              <p className="text-gray-300 text-base leading-relaxed mt-4">
                Competitors use rigid, robotic scripts that frustrate callers. DoubleTap uses dynamic 
                intelligence to understand nuance, handle complex objections, and converse naturally.
              </p>
            </div>
            
            <div className="mt-auto border-t border-white/5 grid grid-cols-2">
                <div className="p-6 bg-red-500/[0.02] text-center border-r border-white/5 transition-all duration-300">
                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Others</div>
                    <div className="text-red-400/80 text-sm font-semibold">Scripted Trees</div>
                </div>
                <div className="p-6 bg-blue-500/[0.05] text-center relative overflow-hidden transition-all duration-300 group-hover:bg-blue-500/20">
                    <div className="text-[10px] text-blue-300 uppercase font-bold tracking-wider mb-1 relative z-10">DoubleTap</div>
                    <div className="text-white text-sm font-bold relative z-10">Fluid Conversation</div>
                </div>
            </div>
          </div>

          {/* Card 2 - Highlighted */}
          <div className="bg-gradient-to-b from-brand-card/60 to-brand-card/90 backdrop-blur-2xl border border-brand-accent/40 rounded-[2.5rem] flex flex-col h-full min-h-[580px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative transform transition-all duration-300 hover:scale-[1.03] overflow-hidden hover:border-brand-accent/60 z-10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-brand-accent to-blue-500" />
            
            <div className="p-10 flex-grow">
               <div className="inline-block px-3 py-1 bg-green-500/10 rounded-lg text-green-400 text-xs font-bold uppercase mb-8 tracking-wider shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                 Outcome: No Dropped Calls
               </div>
              <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 mb-8 shadow-[0_0_20px_rgba(34,197,94,0.2)] border border-green-500/20">
                <Clock size={36} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 leading-tight">Instant Latency Engine</h3>
              <p className="text-gray-200 text-base leading-relaxed mt-4">
                Nothing kills a lead faster than the "AI pause." Our proprietary voice engine 
                delivers responses in under 500ms, creating an indistinguishable-from-human experience.
              </p>
            </div>
            
             <div className="mt-auto border-t border-white/10 grid grid-cols-2">
                <div className="p-8 bg-red-500/[0.05] text-center border-r border-white/10 transition-all duration-300">
                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">Others</div>
                    <div className="text-red-400 text-base font-bold">2-3s Delay</div>
                </div>
                <div className="p-8 bg-green-500/[0.1] text-center relative overflow-hidden transition-all duration-300 group-hover:bg-green-500/30">
                    <div className="text-[10px] text-green-300 uppercase font-bold tracking-wider mb-1 relative z-10">DoubleTap</div>
                    <div className="text-white text-base font-bold relative z-10">&lt;0.5s Latency</div>
                </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-[2rem] flex flex-col h-full min-h-[520px] hover:bg-white/[0.05] transition-all duration-500 group hover:-translate-y-2 overflow-hidden hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-500/30">
            <div className="p-8 flex-grow">
                <div className="inline-block px-3 py-1 bg-purple-500/10 rounded-lg text-purple-400 text-xs font-bold uppercase mb-6 tracking-wider">
                 Outcome: Complete Lead Data
               </div>
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(168,85,247,0.1)] border border-purple-500/20">
                <Layers size={30} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 leading-tight">Deep Integration</h3>
              <p className="text-gray-300 text-base leading-relaxed mt-4">
                We don't just email you a summary. We write directly to your specific CRM fields, 
                trigger custom workflows, and update your calendar in real-time.
              </p>
            </div>
            
             <div className="mt-auto border-t border-white/5 grid grid-cols-2">
                <div className="p-6 bg-red-500/[0.03] text-center border-r border-white/5 transition-all duration-300">
                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Others</div>
                    <div className="text-red-400/80 text-sm font-semibold">Basic Notification</div>
                </div>
                <div className="p-6 bg-purple-500/[0.05] text-center relative overflow-hidden transition-all duration-300 group-hover:bg-purple-500/20">
                    <div className="text-[10px] text-purple-300 uppercase font-bold tracking-wider mb-1 relative z-10">DoubleTap</div>
                    <div className="text-white text-sm font-bold relative z-10">Full 2-Way Sync</div>
                </div>
            </div>
          </div>

        </div>

        {/* CTA Section */}
        <div className="mt-20 flex justify-center">
            <Button 
                variant="secondary"
                className="group flex items-center gap-2 px-8 py-4 text-lg border-white/10 hover:border-brand-accent/50 hover:bg-brand-accent/10"
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
                Start Free Trial
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Button>
        </div>

      </div>
    </section>
  );
};

export default CompetitiveAdvantage;