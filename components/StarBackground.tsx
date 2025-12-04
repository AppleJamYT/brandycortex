import React, { useEffect, useRef } from 'react';

interface StarBackgroundProps {
  className?: string;
}

const StarBackground: React.FC<StarBackgroundProps> = ({ className = "fixed top-0 left-0 w-full h-full pointer-events-none -z-10" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    interface Star {
      x: number;
      y: number;
      size: number;
      opacity: number;
      baseOpacity: number;
      speed: number;
      pulseSpeed: number;
      pulseOffset: number;
    }

    // Fewer stars (80) for a cleaner look
    const stars: Star[] = Array.from({ length: 80 }).map(() => {
        const baseOpacity = Math.random() * 0.5 + 0.3; 
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2 + 0.5, // Round stars
            opacity: baseOpacity,
            baseOpacity: baseOpacity,
            speed: Math.random() * 0.1 + 0.01, 
            pulseSpeed: Math.random() * 0.5 + 0.2,
            pulseOffset: Math.random() * Math.PI * 2,
        }
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Gradient background - Lightened slightly as requested (1 tone lighter than #010203)
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#050A14'); // Slightly lighter top
      gradient.addColorStop(1, '#0B1221'); // Slightly lighter bottom
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      stars.forEach((star) => {
        const time = Date.now() * 0.001;
        const brightness = Math.sin(time * star.pulseSpeed + star.pulseOffset) * 0.5 + 0.5;
        
        let currentOpacity = star.baseOpacity + brightness * 0.3;
        currentOpacity = Math.max(0.1, Math.min(1, currentOpacity));

        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        
        // Soft glow for larger stars
        if (star.size > 1.5) {
             ctx.shadowBlur = 8;
             ctx.shadowColor = "rgba(255, 255, 255, 0.4)";
        } else {
             ctx.shadowBlur = 0;
        }
        
        star.y -= star.speed;
        if (star.y < -10) {
            star.y = height + 10;
            star.x = Math.random() * width;
        }

        // Draw Round Star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className={className}
    />
  );
};

export default StarBackground;