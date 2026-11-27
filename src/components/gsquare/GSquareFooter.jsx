import React from 'react';
import { ShieldCheck, Phone, Download, ArrowUp } from 'lucide-react';

const GSquareFooter = ({ project, onOpenModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const projectLogo = project.assets?.logo || '/projects/blue-hills/logo.webp';
  const gsquareLogo = '/projects/gsquare_logo.png';

  return (
    <footer className="bg-[#060b14] text-gray-400 text-xs pt-12 pb-8 border-t-2 border-[#2d66af] relative overflow-hidden">
      
      {/* Subtle Low-Opacity Background Architectural Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '36px 36px'
        }}
      />

      {/* Ambient Blue Radial Glow at Bottom */}
      <div 
        className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full blur-[140px] opacity-15 pointer-events-none"
        style={{ backgroundColor: '#2d66af' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Main Footer Top Row: Project Logo + Powered by G Square + Contact CTAs */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Left: Project Logo + G Square Original Logo side-by-side on mobile and desktop */}
          <div className="flex flex-row items-center gap-3 w-full sm:w-auto">
            
            {/* Project Official Logo on Clean White Pill */}
            <div className="bg-white px-3.5 py-2 rounded-xl shadow-sm flex items-center justify-center flex-1 sm:flex-none">
              <img
                src={projectLogo}
                alt={`${project.name} Logo`}
                className="h-7 sm:h-8 w-auto max-w-[140px] sm:max-w-[170px] object-contain"
              />
            </div>

            {/* G Square Original Logo Only */}
            <div className="bg-white px-3.5 py-2 rounded-xl shadow-sm flex items-center justify-center flex-1 sm:flex-none">
              <img
                src={gsquareLogo}
                alt="G Square Housing Official Logo"
                className="h-7 sm:h-8 w-auto max-w-[110px] sm:max-w-[130px] object-contain"
              />
            </div>

          </div>

          {/* Right: Direct Assistance Buttons - Sleek Compact Premium Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 w-full sm:w-auto">
            
            {/* 1. Phone Helpline - Deep Brand Blue Metallic Compact Button */}
            <a
              href={`tel:${project.phone}`}
              className="group relative overflow-hidden flex items-center justify-center gap-2 py-2 px-3.5 sm:px-4 rounded-xl bg-gradient-to-r from-[#12315c] via-[#1b4b8a] to-[#255c9e] hover:from-[#1b4b8a] hover:to-[#2d66af] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider border border-white/20 shadow-[0_4px_14px_rgba(27,75,138,0.35)] hover:shadow-[0_6px_18px_rgba(27,75,138,0.55)] transition-all duration-300 hover:scale-102 active:scale-98 cursor-pointer"
              title="Call Sales Desk"
            >
              {/* Shimmer Light Reflection Sweep on Hover */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

              <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-xs">
                <Phone size={11} className="stroke-[2.5]" />
              </div>
              <span className="truncate tracking-wide">{project.displayPhone}</span>
            </a>

            {/* 2. Download Brochure - Royal Brand Blue Gradient Compact Button */}
            <a
              href={project.assets?.brochure || '#'}
              download={project.assets?.brochure ? `${project.name} Brochure.pdf` : undefined}
              onClick={(e) => {
                if (onOpenModal) {
                  e.preventDefault();
                  onOpenModal('Download Brochure (PDF)');
                }
              }}
              className="group relative overflow-hidden flex items-center justify-center gap-2 py-2 px-3.5 sm:px-4 rounded-xl bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] hover:from-[#163f73] hover:to-[#225492] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider border border-white/25 shadow-[0_4px_14px_rgba(45,102,175,0.4)] hover:shadow-[0_6px_18px_rgba(45,102,175,0.6)] transition-all duration-300 hover:scale-102 active:scale-98 cursor-pointer"
              title="Download Brochure"
            >
              {/* Shimmer Light Reflection Sweep on Hover */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-xs">
                <Download size={11} className="stroke-[2.5]" />
              </div>
              <span className="tracking-wide whitespace-nowrap">Download Brochure</span>
            </a>

          </div>

        </div>

        {/* Bottom Section: RERA Official Badge Brought Down + Disclaimer + Copyright */}
        <div className="space-y-4 pt-1">
          
          {/* RERA Badge Brought Down to Bottom per User Request */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-300">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
              <span>TN RERA Registered: <strong className="text-white font-mono tracking-wide">{project.reraId || 'TN/22/Layout/3785/2023'}</strong></span>
            </div>

            <div className="text-[11px] text-gray-400 font-medium">
              DTCP Approved Plotted Township · {project.address}
            </div>
          </div>

          {/* Legal Disclaimer & Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 pt-2 border-t border-white/5">
            <p className="max-w-2xl text-center sm:text-left leading-relaxed">
              Disclaimer: The content and visuals on this page are for informational purposes only. RERA details and project approvals are as sanctioned by the respective authorities.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
              <span>© {new Date().getFullYear()} G Square. All rights reserved.</span>

              {/* Powered by Nexto Digital (with logo and link) */}
              <a
                href="https://nextodigital.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors group"
                title="Powered by Nexto Digital"
              >
                <span className="text-[10px] text-gray-400 group-hover:text-gray-300">
                  Powered by
                </span>
                <img
                  src="/nexto-logo-white.png"
                  alt="Nexto Digital"
                  className="h-3.5 w-auto object-contain transition-transform group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <span className="text-[11px] font-bold text-gray-300 group-hover:text-white tracking-wide">
                  Nexto Digital
                </span>
              </a>

              <button
                onClick={scrollToTop}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#2d66af] hover:text-white text-gray-300 flex items-center justify-center transition-all cursor-pointer border border-white/10 shadow-xs"
                title="Back to Top"
                aria-label="Back to Top"
              >
                <ArrowUp size={14} />
              </button>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default GSquareFooter;
