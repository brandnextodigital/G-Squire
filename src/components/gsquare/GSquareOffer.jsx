import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const GSquareOffer = ({ project, onOpenModal }) => {
  if (!project.offer) return null;

  const offerImage = project.offer.image || project.heroImage || '/projects/blue_hills_villa_community.jpg';

  return (
    <section id="offers" className="py-12 sm:py-16 bg-[#fefbf7] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative">
        
        {/* Left Flanking Vertical Line with Moving Glowing Blue Gradient Dot */}
        <div className="hidden sm:flex absolute left-1 sm:left-2 lg:left-3 xl:left-4 top-4 bottom-4 w-4 flex-col items-center justify-center pointer-events-none z-20">
          <div className="w-[2px] h-full bg-gradient-to-b from-transparent via-[#2d66af]/35 to-transparent rounded-full relative">
            <div 
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                animation: 'travelDotVerticalLeft 4.5s ease-in-out infinite alternate'
              }}
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-5 h-5 rounded-full bg-[#2d66af]/35 blur-xs animate-ping opacity-75" />
                <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#1b4b8a] via-[#2d66af] to-[#60a5fa] shadow-[0_0_14px_#2d66af,0_0_24px_rgba(45,102,175,0.85)] border border-white/70" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Flanking Vertical Line with Moving Glowing Blue Gradient Dot */}
        <div className="hidden sm:flex absolute right-1 sm:right-2 lg:right-3 xl:right-4 top-4 bottom-4 w-4 flex-col items-center justify-center pointer-events-none z-20">
          <div className="w-[2px] h-full bg-gradient-to-b from-transparent via-[#2d66af]/35 to-transparent rounded-full relative">
            <div 
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                animation: 'travelDotVerticalRight 5.2s ease-in-out infinite alternate'
              }}
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-5 h-5 rounded-full bg-[#2d66af]/35 blur-xs animate-ping opacity-75" />
                <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#1b4b8a] via-[#2d66af] to-[#60a5fa] shadow-[0_0_14px_#2d66af,0_0_24px_rgba(45,102,175,0.85)] border border-white/70" />
              </div>
            </div>
          </div>
        </div>

        {/* Banner Card - Styled after reference layout with site blue & rounded photo */}
        <div 
          className="relative rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] overflow-hidden shadow-2xl transition-all duration-500"
          style={{
            background: `linear-gradient(135deg, ${project.theme.primary} 0%, #1f4f8b 60%, ${project.theme.primaryDark || '#163f73'} 100%)`
          }}
        >
          {/* Subtle ambient lighting glows */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl pointer-events-none" />

          {/* Inner Grid Container */}
          <div className="relative z-10 p-6 sm:p-8 md:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Left Column - Content */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-5 text-left">
                
                {/* Standardized Section Tag with Left Capsule Pill Bar on Dark Background */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-4 rounded-full bg-white shadow-xs" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/95">
                    {project.offer.tag || "Best Value Deal"}
                  </span>
                </div>

                {/* Main Headline - High contrast bold Recoleta / Fraunces */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[44px] font-black text-white tracking-tight leading-[1.15]">
                  {project.offer.title}
                </h2>

                {/* Subtitle & Conditions Description */}
                <div className="space-y-2 max-w-xl">
                  <p className="text-base sm:text-lg text-blue-50/95 font-medium leading-snug">
                    {project.offer.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-blue-100/75 leading-relaxed font-normal">
                    {project.offer.condition}
                  </p>
                </div>

                {/* Quick Trust Highlights */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/95 bg-white/10 px-3 py-1 rounded-full backdrop-blur-xs border border-white/15">
                    <CheckCircle2 size={13} className="text-emerald-300" /> ₹1,500 / Sq.ft. Launch Rate
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/95 bg-white/10 px-3 py-1 rounded-full backdrop-blur-xs border border-white/15">
                    <CheckCircle2 size={13} className="text-emerald-300" /> 50 World-Class Amenities
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/95 bg-white/10 px-3 py-1 rounded-full backdrop-blur-xs border border-white/15">
                    <CheckCircle2 size={13} className="text-emerald-300" /> DTCP & RERA Approved
                  </span>
                </div>

                {/* Pill CTA Button - Title case matching reference button exactly */}
                <div className="pt-2">
                  <button
                    onClick={() => onOpenModal(`Claim Exclusive Offer: ${project.offer.title}`)}
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full font-extrabold text-sm text-slate-950 bg-[#cbf348] hover:bg-[#d8fc57] shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 group"
                  >
                    <span>Claim Offer Now</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right Column - Inset Framed Photo with rounded corners */}
              <div className="lg:col-span-5 relative group">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20 h-[260px] sm:h-[320px] lg:h-[380px] w-full bg-slate-900">
                  <img
                    src={offerImage}
                    alt={project.offer.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle inner gradient shadow to blend nicely */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating Glass Pill Badge */}
                  <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md shadow-md text-[10px] font-bold text-[#2d66af] uppercase tracking-wider">
                    Limited Period
                  </div>
                  
                  {/* Bottom Image Caption */}
                  <div className="absolute bottom-3 left-4 right-4 text-white text-xs font-semibold drop-shadow-md">
                    G Square Blue Hills · Dindigul
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default GSquareOffer;
