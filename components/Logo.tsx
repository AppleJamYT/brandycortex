import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 40 40" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Abstract geometric W/M shape representing DoubleTap/Waveform */}
    <path 
      d="M8 12L14 26L20 12L26 26L32 12" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
    <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="0" fill="white" fillOpacity="0.05" />
  </svg>
);

export default Logo;