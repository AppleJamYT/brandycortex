import React from 'react';
import Logo from './Logo';
import { Twitter, Linkedin, Instagram, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 border-t border-white/5 bg-[#020617] text-center relative z-10">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center justify-center mb-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 opacity-80">
                        <Logo className="w-full h-full" />
                    </div>
                    <span className="text-2xl font-bold text-white tracking-tight">DoubleTap</span>
                </div>
                
                <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed mb-8">
                    The AI receptionist that never sleeps. Capturing 100% of your inbound opportunity, 24/7/365.
                </p>

                {/* Socials */}
                <div className="flex items-center gap-6">
                    {[
                        { icon: Twitter, href: '#' },
                        { icon: Linkedin, href: '#' },
                        { icon: Instagram, href: '#' },
                        { icon: Youtube, href: '#' }
                    ].map((Social, index) => (
                        <a 
                            key={index} 
                            href={Social.href} 
                            className="p-3 bg-white/5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-all hover:scale-110 active:scale-95 border border-white/5"
                        >
                            <Social.icon size={20} />
                        </a>
                    ))}
                </div>
            </div>

            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                <p>&copy; 2025 DoubleTap AI. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;