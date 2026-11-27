import React, { useState } from 'react';
import {
  Layers,
  Home,
  ShieldCheck,
  Trophy,
  FileCheck,
  Navigation,
  Calendar,
  ArrowRight
} from 'lucide-react';

const highlightIcons = [Layers, Home, ShieldCheck, Trophy, FileCheck, Navigation];

// Gradient tone palette for the 6 cards matching reference image progression
const cardAccents = [
  { primary: '#1a3c6b', light: '#eff6ff' },
  { primary: '#224e8a', light: '#eff6ff' },
  { primary: '#2d66af', light: '#f0f6ff' },
  { primary: '#3574c4', light: '#f0f7ff' },
  { primary: '#0284c7', light: '#f0f9ff' },
  { primary: '#0891b2', light: '#f0fdfa' },
];

const GSquareHighlights = ({ project, onOpenModal }) => {
  // Cursor tracking for interactive background spotlight circle reveal
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <section 
      id="highlights" 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-br from-[#102a4e] via-[#1a4478] to-[#2d66af] cursor-default"
    >
      {/* 0. Soft ambient background landscape photo blended with blue gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden opacity-12 mix-blend-luminosity">
        <img
          src="/Plots_sirumalai.jpg"
          alt="Sirumalai Plots Background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* 1. Sirumalai Plots Photo revealed inside the circle spotlight on hover */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0 select-none overflow-hidden"
        style={{
          opacity: isHovered ? 1 : 0,
          maskImage: `radial-gradient(circle 180px at ${mousePos.x}px ${mousePos.y}px, black 0%, black 65%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(circle 180px at ${mousePos.x}px ${mousePos.y}px, black 0%, black 65%, transparent 100%)`,
        }}
      >
        <img
          src="/Plots_sirumalai.jpg"
          alt="Sirumalai Plots Spotlight Reveal"
          className="w-full h-full object-cover object-center filter brightness-110 contrast-105"
        />
        <div className="absolute inset-0 bg-[#2d66af]/15 mix-blend-overlay" />
      </div>

      {/* 2. Luminous Glowing Ring around the Spotlight Circle */}
      {isHovered && (
        <div
          className="absolute pointer-events-none z-0 rounded-full transition-transform duration-75"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            width: '360px',
            height: '360px',
            transform: 'translate(-50%, -50%)',
            border: '2px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0 0 35px rgba(45, 102, 175, 0.65), inset 0 0 25px rgba(255, 255, 255, 0.3)',
          }}
        />
      )}

      {/* Ambient background glow spheres for depth */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none select-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#3574c4]/30 blur-3xl pointer-events-none select-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with White Capsule Bar on Dark Blue Background */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-4 rounded-full bg-white shadow-xs" />
              <span className="text-xs font-bold uppercase tracking-widest text-blue-100">
                Key Advantages · {project.city}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Project <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-white bg-clip-text text-transparent">Highlights</span>
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/85 mt-2 max-w-xl font-normal leading-relaxed">
              Why {project.name} is the top investment and residential destination in {project.city}.
            </p>
          </div>

          <button
            onClick={() => onOpenModal('Schedule a Site Visit')}
            className="self-start md:self-auto flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#2d66af] bg-white hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
          >
            <Calendar size={15} className="text-[#2d66af]" />
            <span>Schedule Site Visit</span>
            <ArrowRight size={14} className="text-[#2d66af]" />
          </button>
        </div>

        {/* Highlights Cards Grid - Interactive Animations on Hover */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {project.highlights.map((item, index) => {
            const Icon = highlightIcons[index % highlightIcons.length];
            const accent = cardAccents[index % cardAccents.length];
            const seqNum = String(index + 1).padStart(2, '0');

            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_20px_45px_rgba(0,0,0,0.22)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] transition-all duration-500 flex flex-col justify-between group hover:-translate-y-3 relative overflow-hidden min-h-[220px]"
              >
                {/* 1. Top-Left Rounded Accent Arc - Animated glow & scale on hover */}
                <div className="absolute top-0 left-0 w-12 h-12 pointer-events-none select-none transition-transform duration-500 group-hover:scale-110">
                  <svg className="w-full h-full" viewBox="0 0 48 48" fill="none">
                    <path
                      d="M 44 3 L 16 3 C 8.8 3 3 8.8 3 16 L 3 44"
                      stroke={accent.primary}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      className="transition-all duration-500 group-hover:drop-shadow-[0_0_6px_rgba(45,102,175,0.8)]"
                    />
                  </svg>
                </div>

                {/* 2. Top-Right Subtle Dotted Border Segment - Animated color on hover */}
                <div className="absolute top-0 right-0 w-14 h-10 pointer-events-none select-none">
                  <svg className="w-full h-full" viewBox="0 0 56 40" fill="none">
                    <path
                      d="M 0 3 L 38 3 C 48 3 53 8 53 18 L 53 40"
                      stroke="#cbd5e1"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                      className="transition-colors duration-300 group-hover:stroke-[#2d66af]"
                    />
                  </svg>
                </div>

                {/* 3. Left Side Vertical Decorative Dots - Staggered bounce & color change on hover */}
                <div className="absolute top-14 left-1.5 flex flex-col gap-1.5 pointer-events-none select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 transition-all duration-300 group-hover:bg-[#2d66af] group-hover:scale-125" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 transition-all duration-300 delay-75 group-hover:bg-[#2d66af] group-hover:scale-125" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 transition-all duration-300 delay-150 group-hover:bg-[#2d66af] group-hover:scale-125" />
                </div>

                {/* Card Top: Icon */}
                <div className="pt-2">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-115 shadow-xs"
                    style={{
                      backgroundColor: accent.light,
                      color: accent.primary
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  {/* Highlight Value - Zooms & shifts on hover */}
                  <div className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight leading-none mt-1 transition-transform duration-300 group-hover:scale-105 origin-left">
                    {item.number.includes('%') ? (
                      <>
                        {item.number.replace('%', '')}
                        <span className="font-sans font-black" style={{ color: accent.primary }}>%</span>
                      </>
                    ) : (
                      item.number
                    )}
                    {item.unit && (
                      <span className="text-[11px] sm:text-xs font-bold text-gray-500 ml-1 block sm:inline mt-0.5 sm:mt-0 transition-colors duration-300 group-hover:text-[#2d66af]">
                        {item.unit}
                      </span>
                    )}
                  </div>

                  {/* Highlight Label */}
                  <div className="text-[11px] sm:text-xs font-extrabold text-gray-800 mt-2 uppercase tracking-wider">
                    {item.label}
                  </div>
                </div>

                {/* Card Bottom: Description & Sequence Badge */}
                <div className="mt-3 pt-2.5 border-t border-gray-100/90 pb-3">
                  <p className="text-[10px] sm:text-[11px] text-gray-500 leading-relaxed pr-5">
                    {item.desc}
                  </p>
                </div>

                {/* 4. Bottom-Right Angled Triangle Badge with Sequence Number - Expands on hover */}
                <div
                  className="absolute bottom-0 right-0 w-11 h-11 group-hover:w-13 group-hover:h-13 transition-all duration-300 flex items-end justify-end p-1 select-none pointer-events-none"
                  style={{
                    backgroundColor: accent.primary,
                    clipPath: 'polygon(100% 0, 0 100%, 100% 100%)'
                  }}
                >
                  <span className="text-[10px] font-black text-white leading-none pr-1 pb-1 font-mono tracking-tighter transition-transform duration-300 group-hover:scale-125">
                    {seqNum}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default GSquareHighlights;