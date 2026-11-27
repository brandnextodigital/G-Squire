import React, { useState, useEffect } from 'react';

const GSquarePreloader = ({ project }) => {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Show premium minimal preloader on initial page load
    const timer = setTimeout(() => {
      setFading(true);
      const removeTimer = setTimeout(() => {
        setLoading(false);
      }, 600); // 600ms fade transition
      return () => clearTimeout(removeTimer);
    }, 1100); // 1.1s display time

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  const logoSrc = project?.assets?.logo || '/projects/blue-hills/logo.webp';

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-white flex flex-col items-center justify-center transition-all duration-700 ease-out pointer-events-none select-none ${
        fading ? 'opacity-0 scale-102 blur-xs' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background delicate radial glow */}
      <div 
        className="absolute w-80 h-80 rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ backgroundColor: '#2d66af' }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Project Official Logo */}
        <div className="p-3 bg-white/80 rounded-2xl shadow-sm border border-gray-100">
          <img
            src={logoSrc}
            alt={project?.name || 'Project Logo'}
            className="h-12 sm:h-14 w-auto max-w-[220px] object-contain animate-fadeIn"
          />
        </div>

        {/* Minimal Slender Progress Bar */}
        <div className="w-36 sm:w-44 h-[2.5px] bg-gray-100 rounded-full overflow-hidden mt-6 relative shadow-inner">
          <div className="h-full bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#60a5fa] rounded-full animate-preloaderFill" />
        </div>

        {/* Minimal Subtitle */}
        <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-gray-400 mt-3.5">
          {project?.name || 'G SQUARE'} · {project?.city || 'RESIDENTIAL TOWNSHIP'}
        </div>
      </div>
    </div>
  );
};

export default GSquarePreloader;
