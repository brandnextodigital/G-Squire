import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Video,
  Map,
  Compass,
  Phone,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Sparkles,
  Lock,
  Eye
} from 'lucide-react';

const GSquareWalkthrough = ({ project, onOpenModal }) => {
  const [activeTab, setActiveTab] = useState(0); // 0: Video Walkthrough, 1: Master Layout Plan
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const SLIDE_DURATION = 6500; // 6.5s per slide
  const TICK_INTERVAL = 50;

  // Auto-slide progress bar animation
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (TICK_INTERVAL / SLIDE_DURATION) * 100;
        if (next >= 100) {
          setActiveTab((cur) => (cur === 0 ? 1 : 0));
          return 0;
        }
        return next;
      });
    }, TICK_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, activeTab]);

  const handleTabClick = (tabIndex) => {
    setActiveTab(tabIndex);
    setProgress(0);
  };

  const layoutPlanImage = project.assets?.layoutPlan || '/projects/blue-hills/layout-plan.jpg';
  const youtubeId = project.video?.youtubeId || 'iHKT3ucKbZE';

  return (
    <section id="walkthrough" className="py-16 sm:py-24 bg-[#0a1424] text-white relative overflow-hidden">
      
      {/* Ambient Lighting & Glow Background */}
      <div 
        className="absolute -top-40 right-1/4 w-[500px] h-[500px] rounded-full blur-[160px] opacity-25 pointer-events-none"
        style={{ backgroundColor: '#2d66af' }}
      />
      <div 
        className="absolute -bottom-40 left-10 w-[450px] h-[450px] rounded-full blur-[140px] opacity-20 pointer-events-none"
        style={{ backgroundColor: '#1e4976' }}
      />

      <div className="relative z-10 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Unified 2-Column Layout: Left 32% (Content + Tabs) & Right 68% (Peek Carousel) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: 32% Width - Header, Description, 2 Tabs with Progress Bars, Call Now */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-6">
            
            {/* Header Tag with Standardized White Capsule Bar on Dark Background */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-4 rounded-full bg-white shadow-xs" />
                <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
                  Project Experience · {project.name}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-[1.18]">
                Product Walkthrough & <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-white bg-clip-text text-transparent">Layout Plan</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-300/90 mt-3 leading-relaxed">
                Take an immersive 4K drone tour of {project.name} and explore the sanctioned DTCP & RERA master layout plan with boundary demarcations.
              </p>
            </div>

            {/* 2 HORIZONTAL TABS WITH INTEGRATED AUTO-SLIDE PROGRESS BARS */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-2 border border-white/10 shadow-lg">
              <div className="grid grid-cols-2 gap-2">
                
                {/* Tab 1: Product Walkthrough */}
                <button
                  onClick={() => handleTabClick(0)}
                  className={`relative p-3 sm:p-3.5 rounded-xl transition-all text-left flex flex-col justify-between cursor-pointer ${
                    activeTab === 0
                      ? 'bg-white/10 text-white shadow-md border border-white/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Video size={16} className={activeTab === 0 ? 'text-[#60a5fa]' : 'text-gray-500'} />
                    <span className="text-xs sm:text-sm font-extrabold tracking-wide">
                      Walkthrough
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-1 line-clamp-1 font-medium">
                    4K Drone & Site Tour
                  </div>

                  {/* Horizontal Progress Bar Track */}
                  <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden mt-3">
                    <div
                      className="h-full bg-gradient-to-r from-[#2d66af] via-[#4d8be0] to-blue-300 rounded-full transition-all duration-75 ease-linear"
                      style={{
                        width: activeTab === 0 ? `${progress}%` : '0%'
                      }}
                    />
                  </div>
                </button>

                {/* Tab 2: Layout Plan */}
                <button
                  onClick={() => handleTabClick(1)}
                  className={`relative p-3 sm:p-3.5 rounded-xl transition-all text-left flex flex-col justify-between cursor-pointer ${
                    activeTab === 1
                      ? 'bg-white/10 text-white shadow-md border border-white/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Map size={16} className={activeTab === 1 ? 'text-[#60a5fa]' : 'text-gray-500'} />
                    <span className="text-xs sm:text-sm font-extrabold tracking-wide">
                      Layout Plan
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-1 line-clamp-1 font-medium">
                    Sanctioned Master Plan
                  </div>

                  {/* Horizontal Progress Bar Track */}
                  <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden mt-3">
                    <div
                      className="h-full bg-gradient-to-r from-[#2d66af] via-[#4d8be0] to-blue-300 rounded-full transition-all duration-75 ease-linear"
                      style={{
                        width: activeTab === 1 ? `${progress}%` : '0%'
                      }}
                    />
                  </div>
                </button>

              </div>
            </div>

            {/* Quick Action Buttons: Book Free Cab Visit + Call Now */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onOpenModal('Book a Free Site Visit (Walkthrough & Layout)')}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] transform hover:scale-102 active:scale-98"
                >
                  <span>Book Free Cab Visit</span>
                  <ArrowRight size={14} />
                </button>

                {/* Call Now Button with Direct tel: link */}
                <a
                  href={`tel:${project.phone}`}
                  className="px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-[#2d66af] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:scale-102 active:scale-98"
                  title="Call Sales Desk Directly"
                >
                  <Phone size={14} className="text-emerald-400 shrink-0" />
                  <span>Call Now</span>
                </a>
              </div>

              {/* Trust Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-gray-300">
                <span className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                  <ShieldCheck size={12} className="text-emerald-400" /> DTCP & RERA Approved
                </span>
                <span className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                  <Sparkles size={12} className="text-amber-400" /> 185 Clear Title Plots
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: 68% Width - Symmetrical Peek Carousel Viewport */}
          <div 
            className="lg:col-span-8 relative overflow-hidden rounded-2xl sm:rounded-3xl p-1"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Manual Slide Navigation Arrows */}
            <button
              onClick={() => handleTabClick(activeTab === 0 ? 1 : 0)}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-xl hover:scale-110 active:scale-95"
              aria-label="Toggle Slide"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => handleTabClick(activeTab === 0 ? 1 : 0)}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-xl hover:scale-110 active:scale-95"
              aria-label="Toggle Slide"
            >
              <ChevronRight size={20} />
            </button>

            {/* Sliding Track: 3 Symmetrical Cards so there is ALWAYS a 30% Peek Card on the Right! */}
            <div
              className="flex gap-4 sm:gap-6 transition-transform duration-700 ease-out"
              style={{
                transform: activeTab === 0 ? 'translateX(0%)' : 'translateX(calc(-72% - 1.25rem))'
              }}
            >
              
              {/* CARD 1: YouTube Video Embed Container (Full Stage in Tab 0) */}
              <div 
                className={`w-[85%] sm:w-[76%] lg:w-[72%] shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border transition-all duration-500 bg-black aspect-video relative group ${
                  activeTab === 0
                    ? 'border-[#2d66af]/60 ring-2 ring-[#2d66af]/30 opacity-100'
                    : 'border-white/10 opacity-70 cursor-pointer hover:opacity-100'
                }`}
                onClick={() => {
                  if (activeTab !== 0) handleTabClick(0);
                }}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
                  title={project.video?.title || `${project.name} Drone Tour`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />

                {/* Overlay Badge for Video */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold tracking-wider uppercase text-white flex items-center gap-1.5 pointer-events-none border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span>Official Drone Walkthrough</span>
                </div>
              </div>

              {/* CARD 2: Master Layout Plan Card - Light Blue Styled with Click Form Popup! (Full Stage in Tab 1) */}
              <div
                className={`w-[85%] sm:w-[76%] lg:w-[72%] shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 transition-all duration-500 aspect-video relative group cursor-pointer ${
                  activeTab === 1
                    ? 'border-[#2d66af] ring-4 ring-[#2d66af]/20 bg-[#162d4a]/70 opacity-100'
                    : 'border-blue-400/30 opacity-75 hover:opacity-100 bg-[#102238]/60'
                }`}
                onClick={() => {
                  if (activeTab !== 1) {
                    handleTabClick(1);
                  } else {
                    onOpenModal(`Unlock & Download High-Resolution Master Layout Plan: ${project.name}`);
                  }
                }}
              >
                {/* Layout Blueprint Image with Light Blue Blueprint Tint */}
                <img
                  src={layoutPlanImage}
                  alt={`${project.name} Master Layout Plan`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-[0.92] contrast-[1.08]"
                />

                {/* Subtle Light Blue Gradient Overlay (User: layout plan light blue ah irukkanu) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e213b]/90 via-[#2d66af]/15 to-transparent pointer-events-none" />

                {/* Light Blue Header Pill Badge */}
                <div className="absolute top-3 left-3 px-3.5 py-1.5 rounded-full bg-[#2d66af] text-[10px] font-bold tracking-wider uppercase text-white flex items-center gap-1.5 shadow-md border border-white/20">
                  <Compass size={13} className="text-blue-200" />
                  <span>DTCP & RERA Sanctioned Master Plan</span>
                </div>

                {/* Click to Open Form Popup Prompt at Bottom */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold text-white drop-shadow-md">
                      {project.name} Master Demarcation
                    </div>
                    <div className="text-[10px] text-blue-200 font-medium">
                      185 Villa Plots · Click to Unlock Full Plan
                    </div>
                  </div>

                  <span className="hidden sm:flex px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#2d66af] to-[#1f4b82] text-[10px] font-bold uppercase tracking-wider text-white shadow-md items-center gap-1.5 group-hover:scale-105 transition-transform border border-white/20">
                    <Lock size={11} className="text-amber-300" />
                    <span>Unlock Plan</span>
                  </span>
                </div>

                {/* 30% Teaser Ribbon when peeking on the right */}
                {activeTab === 0 && (
                  <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px] flex items-center justify-center group-hover:bg-black/10 transition-colors">
                    <span className="px-3.5 py-1.5 rounded-full bg-white text-gray-950 text-xs font-bold shadow-xl flex items-center gap-1.5 transform group-hover:scale-105 transition-transform">
                      <span>View Layout Plan</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                )}
              </div>

              {/* CARD 3: Video Peeker (When Layout Plan is in Full View, Video peeks 30% on the right!) */}
              <div
                className="w-[85%] sm:w-[76%] lg:w-[72%] shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-black aspect-video relative group cursor-pointer opacity-75 hover:opacity-100 transition-all duration-500"
                onClick={() => handleTabClick(0)}
                title="Click to switch back to Video Walkthrough"
              >
                <div className="relative w-full h-full bg-slate-900 flex items-center justify-center">
                  {/* YouTube thumbnail background */}
                  <img
                    src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                    alt="Video Tour Preview"
                    className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

                  {/* Play Button & Teaser Pill */}
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play size={20} className="fill-white translate-x-0.5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/90 text-gray-950 text-[11px] font-bold shadow-md flex items-center gap-1">
                      <span>Watch Video Tour</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>

                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold tracking-wider uppercase text-white flex items-center gap-1.5 border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span>Drone Walkthrough</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Slider Dots / Status Bar at Bottom (without 'Hover to pause auto-slide') */}
            <div className="flex items-center justify-between pt-3 px-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
                <span>
                  {activeTab === 0 ? "Video Tour Active" : "Layout Plan Active"}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleTabClick(0)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeTab === 0 ? 'w-6 bg-[#2d66af]' : 'w-2 bg-white/20 hover:bg-white/50'
                  }`}
                  aria-label="Slide 1: Walkthrough"
                />
                <button
                  onClick={() => handleTabClick(1)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeTab === 1 ? 'w-6 bg-[#2d66af]' : 'w-2 bg-white/20 hover:bg-white/50'
                  }`}
                  aria-label="Slide 2: Layout Plan"
                />
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default GSquareWalkthrough;
