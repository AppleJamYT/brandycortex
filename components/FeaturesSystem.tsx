import React, { useRef } from 'react';
import { Cpu, Calendar, Database, ArrowDown } from 'lucide-react';
import Button from './Button';
import { motion, useScroll, useTransform } from 'framer-motion';

const FeaturesSystem: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section ref={ref} id="architecture" className="py-32 relative overflow-hidden bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div style={{ y: yText }} className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Complete Lead Capture System</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Here's exactly what happens when a lead calls your business.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start relative z-10">
          
          {/* Step 1: The AI Core (Left Side) */}
          <div className="lg:col-span-7 h-full flex flex-col">
            <div className="bg-brand-dark/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden group h-full shadow-[0_0_60px_rgba(0,0,0,0.6)] hover:border-brand-accent/20 transition-all duration-500 min-h-[500px]">
                
                {/* Step Indicator */}
                <div className="absolute top-6 left-8 text-sm font-bold tracking-widest text-brand-accent/70 uppercase">Step 01: Intake</div>

                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] group-hover:bg-brand-accent/10 transition-colors duration-700" />
                
                <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                    <div className="w-20 h-20 bg-brand-accent/10 rounded-2xl flex items-center justify-center text-brand-accent mb-8 border border-brand-accent/20 shadow-[0_0_20px_rgba(96,165,250,0.15)] backdrop-blur-sm mt-8">
                        <Cpu size={40} />
                    </div>
                    <h3 className="text-4xl font-bold mb-6 text-white leading-tight">24/7 AI Receptionist Answers Instantly</h3>
                    <p className="text-xl text-gray-200 leading-relaxed mb-10">
                    The moment a lead calls, our AI answers in under 0.2s. It understands context, handles objections naturally, and qualifies the lead just like your best employee would.
                    </p>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-6 mt-auto">
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/5 group-hover:bg-white/10 transition-colors">
                        <div className="text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2 drop-shadow-[0_0_15px_rgba(96,165,250,0.6)]">
                            &lt;0.2s
                        </div>
                        <div className="text-sm font-semibold text-gray-200">Answer Time</div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/5 group-hover:bg-white/10 transition-colors">
                        <div className="text-4xl lg:text-5xl font-extrabold text-brand-success mb-2 drop-shadow-[0_0_15px_rgba(52,211,153,0.6)]">
                            100%
                        </div>
                        <div className="text-sm font-semibold text-gray-200">Capture Rate</div>
                    </div>
                </div>
                </div>
            </div>
          </div>

          {/* Steps 2 & 3: Action (Right Side) */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full relative">
            
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 -z-10" />

            {/* Feature 2: Booking */}
            <motion.div 
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white/[0.03] backdrop-blur-lg border border-white/10 rounded-[2.5rem] p-10 hover:bg-white/[0.06] hover:border-brand-glow/40 transition-all group relative overflow-hidden flex-1"
            >
                <div className="absolute top-6 left-8 text-sm font-bold tracking-widest text-brand-glow/70 uppercase">Step 02: Schedule</div>
                
                <div className="flex items-start gap-6 mt-8">
                    <div className="w-16 h-16 bg-brand-glow/10 rounded-2xl flex items-center justify-center text-brand-glow shrink-0">
                        <Calendar size={32} />
                    </div>
                    <div>
                        <h4 className="text-2xl font-bold text-white mb-3">Direct Booking</h4>
                        <p className="text-gray-200 text-lg leading-relaxed">
                            Qualified leads are booked directly into your calendar in real-time. No back-and-forth, just booked appointments.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Visual Flow Arrow */}
            <div className="flex justify-center text-white/30">
                <ArrowDown size={32} className="animate-bounce" />
            </div>

            {/* Feature 3: CRM Sync */}
            <motion.div 
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white/[0.03] backdrop-blur-lg border border-white/10 rounded-[2.5rem] p-10 hover:bg-white/[0.06] hover:border-brand-success/40 transition-all group relative overflow-hidden flex-1"
            >
                <div className="absolute top-6 left-8 text-sm font-bold tracking-widest text-brand-success/70 uppercase">Step 03: Data</div>

                <div className="flex items-start gap-6 mt-8">
                    <div className="w-16 h-16 bg-brand-success/10 rounded-2xl flex items-center justify-center text-brand-success shrink-0">
                        <Database size={32} />
                    </div>
                    <div>
                        <h4 className="text-2xl font-bold text-white mb-3">Instant CRM Sync</h4>
                        <p className="text-gray-200 text-lg leading-relaxed">
                            Calls are transcribed, summarized, and pushed to your CRM immediately with full context and lead scoring.
                        </p>
                    </div>
                </div>
            </motion.div>

          </div>
        </div>
        
        {/* CTA Section */}
        <div className="mt-16 text-center">
             <Button 
                variant="primary" 
                className="text-lg px-12 py-4"
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
                Start Free Trial
            </Button>
            <p className="mt-4 text-gray-400 text-sm">Experience the full flow in minutes. No credit card required.</p>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSystem;