import React, { useState, useEffect } from 'react';
import Button from './Button';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Use a higher threshold for a more deliberate transition
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none p-4 transition-all duration-[800ms] cubic-bezier(0.4, 0, 0.2, 1)">
        <nav 
          className={`
            pointer-events-auto transition-all duration-[800ms] cubic-bezier(0.4, 0, 0.2, 1)
            flex items-center justify-between
            ${isScrolled 
              ? 'w-[98%] max-w-5xl rounded-full bg-brand-dark/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-4 px-8 mt-4' 
              : 'w-full max-w-7xl bg-transparent border-b border-white/0 py-6 px-6 md:px-8 mt-0'
            }
          `}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth'})}>
            <div className={`transition-all duration-[800ms] ${isScrolled ? 'w-8 h-8' : 'w-10 h-10'}`}>
               <Logo className="w-full h-full" />
            </div>
            <span className={`text-xl font-bold tracking-tight text-white transition-all duration-[800ms] ${isScrolled ? 'opacity-0 w-0 overflow-hidden md:opacity-100 md:w-auto md:ml-2' : 'opacity-100 ml-2'}`}>
              DoubleTap
            </span>
          </div>

          {/* Desktop Links */}
          <div className={`hidden md:flex items-center transition-all duration-[800ms] ${isScrolled ? 'gap-2' : 'gap-8'}`}>
            {[
              { name: 'How it Works', href: '#architecture' },
              { name: 'Comparison', href: '#comparison' },
              { name: 'Pricing', href: '#pricing' },
            ].map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-medium transition-all duration-300 px-5 py-2 rounded-full hover:bg-white/10 ${isScrolled ? 'text-gray-300 hover:text-white' : 'text-gray-300 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block shrink-0">
            <Button 
              variant="primary" 
              className={`transition-all duration-[800ms] ${isScrolled ? 'px-6 py-2.5 text-xs' : 'px-8 py-3 text-sm'}`}
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Free Trial
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-brand-dark/95 backdrop-blur-3xl md:hidden flex flex-col items-center justify-center space-y-8 p-8 transition-opacity duration-300">
           <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2"
            >
              <X size={32} />
            </button>
          
          <div className="w-16 h-16 mb-4">
            <Logo className="w-full h-full" />
          </div>

          <a href="#architecture" onClick={(e) => handleLinkClick(e, '#architecture')} className="text-2xl font-medium text-white hover:text-brand-accent transition-colors">How it Works</a>
          <a href="#comparison" onClick={(e) => handleLinkClick(e, '#comparison')} className="text-2xl font-medium text-white hover:text-brand-accent transition-colors">Comparison</a>
          <a href="#pricing" onClick={(e) => handleLinkClick(e, '#pricing')} className="text-2xl font-medium text-white hover:text-brand-accent transition-colors">Pricing</a>
          
          <Button fullWidth onClick={() => { setMobileMenuOpen(false); document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }); }} className="mt-8 max-w-xs">Start Free Trial</Button>
        </div>
      )}
    </>
  );
};

export default Navbar;