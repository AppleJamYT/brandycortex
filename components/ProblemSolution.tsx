import React, { useRef } from 'react';
import { XCircle, CheckCircle, PhoneMissed, Zap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ProblemSolution: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Increased parallax range for text
  const yText = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const yCards = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} id="comparison" className="py-52 relative z-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Gradient Mask for Smooth Transition from Hero (Transparent) to Dark */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-dark/90 to-brand-dark pointer-events-none -z-10" />

      {/* Animated Abstract Blobs */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse-slow" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse-slow" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          style={{ y: yText }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Stop Losing Leads to <span className="text-red-400/90">Missed Calls</span></h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comparing the traditional staffing model vs. automated infrastructure.
          </p>
        </motion.div>

        <motion.div style={{ y: yCards }} className="grid md:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Traditional Approach - Problem */}
          <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-[3rem] p-10 lg:p-14 relative overflow-hidden group hover:bg-white/[0.04] transition-all duration-500 hover:border-red-500/20 flex flex-col justify-between">
            {/* Darker, muted vibe for problem */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-bl-[100px] pointer-events-none transition-all duration-700 group-hover:bg-red-500/10" />
            
            <div className="inline-block px-5 py-2 rounded-full bg-red-900/20 border border-red-500/20 text-red-400 text-sm font-bold uppercase tracking-wider mb-10 w-fit">
              The Traditional Approach
            </div>

            <div className="flex items-center gap-6 mb-10">
              <div className="p-5 rounded-3xl bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/10 text-red-500 shadow-lg shadow-red-900/10 group-hover:shadow-red-900/30 transition-shadow duration-500 shrink-0">
                <PhoneMissed size={40} />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-100 leading-tight">The Receptionist Bottleneck</h3>
            </div>
            
            <p className="text-gray-300 text-lg mb-10 border-l-4 border-red-900/50 pl-6">
                Every growing business hits the same wall when scaling.
            </p>

            <ul className="space-y-8">
              {[
                "$3,000-4,000/month per receptionist + benefits",
                "Limited to business hours (8-10 hours/day)",
                "Calls missed during breaks, lunch, sick days",
                "Result: 40-60% of inbound leads go unanswered"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-5 opacity-80 group-hover:opacity-100 transition-opacity">
                  <XCircle className="w-8 h-8 text-red-500/70 shrink-0 mt-0.5" />
                  <span className="text-xl text-gray-200 group-hover:text-white transition-colors font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Approach - Solution */}
          <div className="bg-gradient-to-b from-brand-card/80 to-brand-card/40 backdrop-blur-2xl border border-brand-accent/20 rounded-[3rem] p-10 lg:p-14 relative overflow-hidden transform transition-all duration-500 hover:-translate-y-2 shadow-[0_0_40px_rgba(96,165,250,0.1)] hover:shadow-[0_0_80px_rgba(96,165,250,0.2)] flex flex-col justify-between">
             
             {/* Animated Glow Border Effect */}
             <div className="absolute inset-0 border-2 border-transparent rounded-[3rem] [mask:linear-gradient(white,white)] pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent opacity-50 animate-pulse" />
             </div>

             <div className="absolute top-0 right-0 w-80 h-80 bg-brand-accent/10 rounded-bl-[150px] pointer-events-none blur-3xl group-hover:bg-brand-accent/20 transition-colors duration-700" />
             <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-success/10 rounded-full blur-3xl pointer-events-none" />

            <div className="inline-block px-5 py-2 rounded-full bg-brand-success/10 border border-brand-success/20 text-brand-success text-sm font-bold uppercase tracking-wider mb-10 shadow-[0_0_15px_rgba(52,211,153,0.3)] w-fit">
              The Scalable Solution
            </div>

            <div className="flex items-center gap-6 mb-10">
              <div className="p-5 rounded-3xl bg-gradient-to-br from-brand-accent/20 to-blue-600/10 border border-brand-accent/20 text-brand-accent animate-pulse-slow shadow-lg shadow-blue-500/20 shrink-0">
                <Zap size={40} />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">AI-Powered Lead Capture</h3>
            </div>

            <p className="text-blue-100 text-lg mb-10 border-l-4 border-brand-accent/50 pl-6 font-semibold">
                Never miss an opportunity again.
            </p>

            <ul className="space-y-8">
              {[
                "Fraction of the cost with unlimited capacity",
                "True 24/7/365 availability (never offline)",
                "Qualifies leads, books appointments, routes calls",
                "Result: 100% of leads captured and tracked"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-5">
                  <CheckCircle className="w-8 h-8 text-brand-success shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                  <span className="text-xl text-white font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSolution;