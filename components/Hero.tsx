import React, { useRef } from 'react';
import Button from './Button';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  
  // Increased Parallax effects for prevalence
  const yText = useTransform(scrollY, [0, 500], [0, 350]);
  const ySubtext = useTransform(scrollY, [0, 500], [0, 250]);
  const yButtons = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-32 overflow-hidden text-center px-4 md:px-6">
      
      {/* Inline styles for custom text shimmer animation */}
      <style>{`
        @keyframes textShimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .animate-text-shimmer {
          background-size: 200% auto;
          animation: textShimmer 3s linear infinite;
        }
      `}</style>

      {/* Transparent background to let global stars show through */}
      
      {/* Dynamic Glow Effects */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0" 
      />
      <motion.div 
         animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
         transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
         className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none z-0" 
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div style={{ y: yText, opacity: opacityText }}>
            <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1] mb-8 drop-shadow-2xl"
            >
            The Receptionist that <br />
            {/* Animated Gradient - White to Blue - No Glow */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-300 to-white animate-text-shimmer pb-2">
                Never Sleeps.
            </span>
            </motion.h1>
        </motion.div>

        <motion.p 
          style={{ y: ySubtext, opacity: opacityText }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          // Increased max-width from 3xl to 4xl to ensure 2 lines
          className="text-xl md:text-2xl text-blue-50/90 max-w-4xl mx-auto mb-12 leading-relaxed drop-shadow-md font-medium"
        >
          It answers every call, qualifies leads, books appointments, and syncs with your CRM automatically so you never miss a single opportunity.
        </motion.p>

        <motion.div 
          style={{ y: yButtons, opacity: opacityText }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Button 
            className="w-full sm:w-auto text-lg px-10 py-4 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transition-shadow duration-500"
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Free Trial
          </Button>
          <Button 
            variant="outline" 
            className="w-full sm:w-auto text-lg px-10 py-4 border-white/20 hover:bg-white/5 backdrop-blur-sm"
            onClick={() => document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How It Works
          </Button>
        </motion.div>
      </div>

      {/* Decorative Chevron */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400 opacity-70 cursor-pointer hover:text-white transition-colors z-20"
        onClick={() => {
            document.getElementById('comparison')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </motion.div>
    </section>
  );
};

export default Hero;