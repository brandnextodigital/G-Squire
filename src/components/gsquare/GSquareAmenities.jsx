import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy,
  Dumbbell,
  Footprints,
  Baby,
  Smile,
  Trees,
  Coffee,
  Waves,
  ShieldCheck,
  Compass,
  Sparkles,
  Heart,
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';

const amenityDetails = {
  'Cricket Net': { icon: Trophy, category: 'Sports', color: 'text-amber-600', bg: 'bg-amber-50' },
  'Multipurpose Court': { icon: Activity, category: 'Sports', color: 'text-blue-600', bg: 'bg-blue-50' },
  'Multipurpose Turf': { icon: Trophy, category: 'Sports', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  'Basketball Post': { icon: Trophy, category: 'Sports', color: 'text-orange-600', bg: 'bg-orange-50' },
  'Jogging Track': { icon: Footprints, category: 'Fitness', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  'Jogging Trail': { icon: Footprints, category: 'Fitness', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  'Walking Track': { icon: Footprints, category: 'Fitness', color: 'text-teal-600', bg: 'bg-teal-50' },
  'Reflexology Pathway': { icon: Waves, category: 'Wellness', color: 'text-cyan-600', bg: 'bg-cyan-50' },
  'Kids Jungle Gym': { icon: Baby, category: 'Kids', color: 'text-purple-600', bg: 'bg-purple-50' },
  'Kids Play Area': { icon: Smile, category: 'Kids', color: 'text-purple-600', bg: 'bg-purple-50' },
  'Children Play Area': { icon: Smile, category: 'Kids', color: 'text-purple-600', bg: 'bg-purple-50' },
  'Kids Loop Rung': { icon: Baby, category: 'Kids', color: 'text-purple-600', bg: 'bg-purple-50' },
  'Kids See-Saw': { icon: Smile, category: 'Kids', color: 'text-pink-600', bg: 'bg-pink-50' },
  'Gazebo Seating': { icon: Coffee, category: 'Leisure', color: 'text-amber-700', bg: 'bg-amber-50' },
  'Seating Area': { icon: Coffee, category: 'Leisure', color: 'text-amber-700', bg: 'bg-amber-50' },
  'Family Swing': { icon: Heart, category: 'Family', color: 'text-rose-600', bg: 'bg-rose-50' },
  'Outdoor Gym': { icon: Dumbbell, category: 'Fitness', color: 'text-blue-600', bg: 'bg-blue-50' },
  'Outdoor Aerobics Zone': { icon: Activity, category: 'Fitness', color: 'text-red-600', bg: 'bg-red-50' },
  'Outdoor Aerobics': { icon: Activity, category: 'Fitness', color: 'text-red-600', bg: 'bg-red-50' },
  'Outdoor Park': { icon: Trees, category: 'Nature', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  'Avenue Plantation': { icon: Trees, category: 'Nature', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  'Paved Walkways': { icon: Compass, category: 'Infrastructure', color: 'text-gray-700', bg: 'bg-gray-100' },
  'Party Lawn': { icon: Sparkles, category: 'Social', color: 'text-amber-600', bg: 'bg-amber-50' },
  '24x7 Security & CCTV': { icon: ShieldCheck, category: 'Safety', color: 'text-emerald-600', bg: 'bg-emerald-50' }
};

const amenityImages = {
  'Seating Area': '/projects/blue_hills_villa_community.jpg',
  'Outdoor Park': '/projects/luxury_park_pathway.jpg',
  'Kids Loop Rung': '/projects/blue_hills_landscape_plots.jpg',
  'Gazebo Seating': '/projects/blue_hills_villa_community.jpg',
  'Outdoor Gym': '/projects/luxury_modern_villa.jpg',
  'Outdoor Aerobics Zone': '/projects/luxury_amenity_clubhouse.jpg',
  'Jogging Trail': '/projects/luxury_park_pathway.jpg',
  'Children Play Area': '/projects/blue_hills_landscape_plots.jpg',
  'Cricket Net': '/projects/luxury_amenity_clubhouse.jpg',
  'Multipurpose Court': '/projects/blue-hills/gallery_2.jpg',
  'Multipurpose Turf': '/projects/luxury_amenity_clubhouse.jpg',
  'Basketball Post': '/projects/luxury_amenity_clubhouse.jpg',
  'Jogging Track': '/projects/luxury_park_pathway.jpg',
  'Walking Track': '/projects/luxury_park_pathway.jpg',
  'Reflexology Pathway': '/projects/luxury_park_pathway.jpg',
  'Kids Jungle Gym': '/projects/blue_hills_landscape_plots.jpg',
  'Kids Play Area': '/projects/blue_hills_landscape_plots.jpg',
  'Family Swing': '/projects/blue_hills_villa_community.jpg',
  'Outdoor Aerobics': '/projects/luxury_modern_villa.jpg',
  'Avenue Plantation': '/projects/luxury_park_pathway.jpg',
  'Paved Walkways': '/projects/luxury_aerial_township.jpg',
  'Party Lawn': '/projects/blue_hills_villa_community.jpg',
  '24x7 Security & CCTV': '/projects/luxury_aerial_township.jpg'
};

const GSquareAmenities = ({ project, onOpenModal }) => {
  const amenities = project.amenities || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);

  // Auto-advance carousel every 4.2 seconds when not hovered and autoplay enabled
  useEffect(() => {
    if (!isAutoPlaying || isHovered || amenities.length === 0) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % amenities.length);
    }, 4200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isAutoPlaying, isHovered, amenities.length]);

  if (amenities.length === 0) return null;

  const total = amenities.length;
  const activeAmenity = amenities[activeIndex] || amenities[0];
  const activeImage = amenityImages[activeAmenity.name] || project.heroImage || '/projects/blue_hills_villa_community.jpg';

  // Point 4: Slot 0 is ALWAYS the active card!
  // When activeIndex advances, the next amenity rolls into Slot 0 and becomes the active elevated card!
  const visibleIndices = [0, 1, 2, 3].map((offset) => (activeIndex + offset) % total);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx) => {
    setActiveIndex(idx);
  };

  return (
    <section id="amenities" className="pt-12 sm:pt-16 pb-28 sm:pb-36 bg-[#f1f9ff] relative">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto px-4 mb-8 sm:mb-12">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Lifestyle & Leisure · {project.city}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight">
          Thoughtfully Planned <span className="bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] bg-clip-text text-transparent">Amenities</span>
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-xl mx-auto">
          Enjoy 50+ proposed world-class recreational, fitness, and wellness amenities right inside your secured gated community.
        </p>
      </div>

      {/* FULL WIDTH BACKGROUND IMAGE CARD */}
      <div className="w-full px-2 sm:px-6 lg:px-10 relative">
        <div 
          className="w-full relative min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] rounded-2xl sm:rounded-3xl lg:rounded-[36px] shadow-2xl bg-slate-950 flex flex-col justify-between"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Dynamic Full-Width Background Image with Rounded Corners */}
          <div className="absolute inset-0 rounded-2xl sm:rounded-3xl lg:rounded-[36px] overflow-hidden">
            <img
              key={activeAmenity.name}
              src={activeImage}
              alt={activeAmenity.name}
              className="w-full h-full object-cover transition-all duration-700 ease-out filter brightness-[0.78] contrast-[1.05]"
            />
            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30 pointer-events-none" />
          </div>

          {/* Top Bar inside Showcase */}
          <div className="relative z-20 p-4 sm:p-8 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white shadow-xs max-w-[60%] sm:max-w-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-[10px] sm:text-xs font-black tracking-wider uppercase truncate">
                {project.brandName || "G SQUARE"} · {project.name}
              </span>
            </div>

            {/* Autoplay Status & Slide Counter */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title={isAutoPlaying ? "Pause Auto-scroll" : "Resume Auto-scroll"}
              >
                {isAutoPlaying ? <Pause size={11} className="text-emerald-400" /> : <Play size={11} className="text-amber-400" />}
                <span className="hidden sm:inline text-[11px] uppercase tracking-wider font-bold">
                  {isAutoPlaying ? "Auto Slide" : "Paused"}
                </span>
              </button>

              <div className="px-2.5 sm:px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold tracking-wider">
                {activeIndex + 1} / {total}
              </div>
            </div>
          </div>

          {/* Center Showcase Headline & Details (Ref Image Style) */}
          <div className="relative z-20 px-6 sm:px-12 lg:px-20 py-4 max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-blue-200 bg-blue-900/60 backdrop-blur-md border border-blue-400/30 mb-3 shadow-xs">
              <Sparkles size={12} className="text-amber-300" />
              <span>{activeAmenity.category || "Lifestyle Feature"}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md">
              {activeAmenity.name}
            </h3>

            <p className="text-xs sm:text-base text-gray-200/90 mt-2 max-w-xl leading-relaxed drop-shadow-sm font-normal">
              {activeAmenity.desc || "Curated infrastructure designed for relaxation, community bonding, and healthy holistic living."}
            </p>

            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={() => onOpenModal(`Enquire about ${activeAmenity.name}`)}
                className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] hover:scale-102 active:scale-98"
              >
                <span>Enquire This Amenity</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* INBETWEEN OVERLAPPING DOCK BAR (Half on image, half outside bottom) */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-30 w-[94%] sm:w-[95%] max-w-5xl"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative">
              
              {/* Flanking Manual Navigation Arrows - Desktop & Mobile */}
              <button
                onClick={handlePrev}
                className="absolute -left-2.5 sm:-left-5 top-1/2 -translate-y-1/2 z-40 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-gray-800 shadow-xl hover:scale-110 active:scale-95 flex items-center justify-center transition-all cursor-pointer border border-gray-200 hover:text-[#2d66af] hover:border-[#2d66af]"
                aria-label="Previous Amenities"
                title="Previous Amenities"
              >
                <ChevronLeft size={16} className="stroke-[2.5]" />
              </button>

              <button
                onClick={handleNext}
                className="absolute -right-2.5 sm:-right-5 top-1/2 -translate-y-1/2 z-40 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-gray-800 shadow-xl hover:scale-110 active:scale-95 flex items-center justify-center transition-all cursor-pointer border border-gray-200 hover:text-[#2d66af] hover:border-[#2d66af]"
                aria-label="Next Amenities"
                title="Next Amenities"
              >
                <ChevronRight size={16} className="stroke-[2.5]" />
              </button>

              {/* The Slim White Bar Container */}
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.22)] border border-gray-100/90 relative flex items-stretch overflow-visible">
                
                {/* Left Info Column ('Get a Quote' in reference) */}
                <div className="hidden lg:flex flex-col justify-center px-6 py-3 border-r border-gray-200/90 shrink-0 max-w-[210px]">
                  <div className="text-xs font-bold text-gray-900">
                    Get Brochure
                  </div>
                  <div className="text-[10px] text-gray-500 mt-0.5 leading-snug">
                    Select an amenity below to explore all {total} features.
                  </div>
                </div>

                {/* The 4 Compact Cards with Vertical Dividers (Slot 0 is ALWAYS active!) */}
                <div className="grid grid-cols-2 md:grid-cols-4 flex-1 items-stretch">
                  {visibleIndices.map((idx, slotIdx) => {
                    const item = amenities[idx];
                    if (!item) return null;
                    const isSlot0Active = slotIdx === 0;
                    const config = amenityDetails[item.name] || {
                      icon: Sparkles,
                      category: item.category || 'Feature',
                      color: 'text-[#2d66af]',
                      bg: 'bg-blue-50'
                    };
                    const Icon = config.icon;

                    if (isSlot0Active) {
                      // SLOT 0 IS ALWAYS THE ACTIVE CARD ('Intermodal' Style from Reference)
                      return (
                        <div
                          key={`active-${item.name}`}
                          onClick={() => handleSelect(idx)}
                          className="relative -my-2 sm:-my-4 -translate-y-3 sm:-translate-y-8 bg-[#2d66af] rounded-xl sm:rounded-2xl text-white shadow-2xl px-2 sm:px-3 py-3 sm:py-4 flex flex-col items-center justify-between text-center ring-2 sm:ring-4 ring-white z-40 transition-all duration-300 cursor-pointer animate-fadeInUp"
                        >
                          {/* Pip */}
                          <div className="w-1.5 h-1.5 rounded-full bg-white/90 mb-0.5" />

                          <div className="my-auto flex flex-col items-center">
                            <Icon size={24} className="text-white drop-shadow-xs mb-1" />
                            <div className="text-xs sm:text-sm font-bold text-white leading-tight">
                              {item.name}
                            </div>
                            <div className="text-[9px] text-blue-200 font-semibold uppercase tracking-wider mt-0.5">
                              {config.category}
                            </div>
                          </div>

                          {/* White Circular Button with Arrow (from reference) */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenModal(`Enquire about ${item.name}`);
                            }}
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-gray-950 flex items-center justify-center shadow-md mt-2 cursor-pointer hover:scale-110 active:scale-95 transition-transform"
                            title={`Enquire ${item.name}`}
                          >
                            <ArrowRight size={13} className="stroke-[2.5]" />
                          </button>
                        </div>
                      );
                    }

                    // Inactive Flat Item in Slots 1, 2, 3 with Vertical Divider
                    const isLast = slotIdx === 3;
                    return (
                      <div
                        key={`inactive-${item.name}-${slotIdx}`}
                        onClick={() => handleSelect(idx)}
                        className={`px-2 sm:px-3 py-2.5 sm:py-3 flex flex-col items-center justify-center text-center transition-colors cursor-pointer group ${
                          !isLast ? 'border-r border-gray-200/90' : ''
                        } hover:bg-gray-50/80`}
                        title={`Click to view ${item.name}`}
                      >
                        <div className="mb-1 text-gray-600 group-hover:text-[#2d66af] transition-colors">
                          <Icon size={20} />
                        </div>
                        <div className="text-xs font-bold text-gray-800 group-hover:text-[#2d66af] transition-colors leading-tight line-clamp-1">
                          {item.name}
                        </div>
                        <div className="text-[9px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">
                          {config.category}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default GSquareAmenities;
