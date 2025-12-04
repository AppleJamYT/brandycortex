import React, { useRef } from 'react';
import Button from './Button';
import { Check, ShieldCheck, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Pricing: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} id="pricing" className="py-32 relative overflow-hidden bg-brand-dark">
        {/* Ambient background glows */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px]" />
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div style={{ y: yText }} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-white drop-shadow-lg">
            Investment That <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-brand-accent">Pays for Itself</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            One missed call can cost you $500-$5,000 in lost revenue. How many are you missing?
          </p>
        </motion.div>

        {/* Guarantee Section */}
        <motion.div 
            whileHover={{ scale: 1.01 }}
            className="max-w-4xl mx-auto mb-24 relative group cursor-default"
        >
             <div className="absolute -inset-1 bg-gradient-to-r from-brand-accent via-purple-500 to-brand-accent rounded-[2rem] opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-1000" />
             <div className="relative p-8 rounded-3xl bg-brand-card/60 backdrop-blur-xl border border-white/10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left shadow-2xl">
                <div className="p-5 bg-gradient-to-br from-brand-accent/20 to-blue-600/10 border border-brand-accent/20 rounded-full text-brand-accent shrink-0 shadow-[0_0_20px_rgba(96,165,250,0.3)]">
                    <ShieldCheck size={48} />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-white mb-2">30-Day Performance Guarantee</h3>
                    <p className="text-gray-200 text-base leading-relaxed">If our AI doesn't answer 99%+ of your calls and capture more qualified leads than your current system within 30 days, we'll refund your first month. <span className="font-bold text-white underline decoration-brand-accent/50 underline-offset-4">Zero risk.</span></p>
                </div>
             </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 max-w-6xl mx-auto items-center">
          
          {/* Growth Plan */}
          <motion.div 
            whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.3)" }}
            className="bg-white/[0.03] backdrop-blur-2xl border border-white/5 rounded-[3rem] p-12 flex flex-col transition-all duration-300 relative overflow-hidden group min-h-[700px]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="mb-10 relative z-10">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-3xl font-bold text-white">Growth</h3>
                    <div className="p-3 bg-white/5 rounded-2xl text-green-400">
                        <TrendingUp size={28} />
                    </div>
                </div>
                <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-6xl font-bold text-white">$297</span>
                    <span className="text-gray-400 font-medium text-xl">/mo</span>
                </div>
                <div className="inline-block px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-bold">
                    Replaces 1 part-time receptionist (~$1.5k/mo)
                </div>
            </div>

            <p className="text-gray-300 text-lg mb-12 leading-relaxed relative z-10 border-b border-white/5 pb-10">
                For service businesses taking 5-10 calls per day. Captures every lead during your busiest hours without hiring.
            </p>

            <ul className="space-y-6 text-gray-200 relative z-10 mb-12 flex-grow">
                {[
                    "Up to 200 calls/month handled",
                    "Coverage during business hours (6 AM - 10 PM)",
                    "Calendar & CRM integration (1 platform)",
                    "Email support (24-hour response)"
                ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                        <div className="p-1 rounded-full bg-white/10 mt-1">
                            <Check size={16} className="text-white" />
                        </div>
                        <span className="font-medium text-lg">{item}</span>
                    </li>
                ))}
            </ul>

            <Button fullWidth variant="outline" className="py-6 text-lg border-white/10 hover:bg-white/10 hover:border-white/30 relative z-10">Start Free Trial</Button>
          </motion.div>

          {/* Scale Plan - Featured */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-b from-[#0a0f1e]/90 to-brand-card/90 backdrop-blur-2xl border border-brand-accent/30 rounded-[3rem] p-12 flex flex-col relative shadow-[0_0_80px_rgba(96,165,250,0.15)] group min-h-[760px] transform lg:-translate-y-4"
          >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-50" />
            <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-brand-accent/5 to-transparent opacity-50 pointer-events-none" />
            
            <div className="absolute top-0 right-0 bg-brand-accent text-[#02040a] text-sm font-bold px-8 py-3 rounded-bl-3xl rounded-tr-[3rem] flex items-center gap-2 shadow-lg shadow-brand-accent/20 z-20">
                <Sparkles size={16} fill="currentColor" /> MOST POPULAR
            </div>
            
            <div className="mb-10 relative z-10">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-4xl font-bold text-white">Scale</h3>
                    <div className="p-3 bg-brand-accent/10 rounded-2xl text-brand-accent border border-brand-accent/20">
                        <Zap size={32} />
                    </div>
                </div>
                
                <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-6xl font-bold text-white">$527</span>
                    <span className="text-gray-400 font-medium text-xl">/mo</span>
                </div>
                <div className="inline-block px-4 py-2 rounded-xl bg-blue-500/20 border border-blue-500/30 text-brand-accent text-sm font-bold shadow-[0_0_15px_rgba(96,165,250,0.2)]">
                    Replaces 1-2 full-time staff (~$6k/mo)
                </div>
            </div>

            <p className="text-gray-200 text-lg mb-12 leading-relaxed relative z-10 border-b border-white/10 pb-10">
                For growing businesses serious about capturing 100% of inbound opportunities, 24/7/365.
            </p>

            <ul className="space-y-6 text-gray-100 relative z-10 mb-12 flex-grow">
                {[
                    "Unlimited calls handled",
                    "True 24/7/365 coverage (never offline)",
                    "Smart call routing & lead qualification",
                    "Unlimited CRM & tool integrations",
                    "Dedicated account manager",
                    "Priority support (2-hour response)"
                ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                         <div className="p-1 rounded-full bg-brand-accent mt-1">
                            <Check size={16} className="text-black" />
                        </div>
                        <span className="font-semibold text-lg">{item}</span>
                    </li>
                ))}
            </ul>

            <Button fullWidth variant="primary" className="py-6 text-lg bg-white text-black hover:bg-gray-100 border-none shadow-[0_0_30px_rgba(255,255,255,0.3)] relative z-10 transform transition-transform group-hover:scale-[1.02]">Start Free Trial</Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;