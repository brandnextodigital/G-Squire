import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Building2,
  HeartPulse,
  Train,
  UtensilsCrossed,
  Navigation,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  ShieldCheck,
  Compass
} from 'lucide-react';

const locationCategories = [
  {
    id: 'schools',
    category: 'Schools',
    tag: 'EDUCATION',
    title: 'Schools Nearby',
    desc: 'Premier CBSE & matriculation institutions within walking and short driving distance.',
    image: '/projects/blue-hills/gallery_2.jpg',
    icon: GraduationCap,
    places: [
      { name: 'Kennedy Matric Higher Sec School', dist: '500 m', time: '2 mins', note: 'Walking Distance' },
      { name: 'Soundararaja Vidyalaya CBSE School', dist: '750 m', time: '2 mins', note: 'Top Rated CBSE' },
      { name: 'SMBM National Matric Higher Sec School', dist: '3.5 km', time: '7 mins', note: 'Prestigious Campus' }
    ]
  },
  {
    id: 'colleges',
    category: 'Colleges',
    tag: 'HIGHER EDUCATION',
    title: 'Colleges & Campuses',
    desc: 'Reputed arts, science, and engineering universities for higher education.',
    image: '/projects/blue-hills/gallery_3.jpg',
    icon: Building2,
    places: [
      { name: 'Shri Kumaran Institutions', dist: '600 m', time: '2 mins', note: 'Immediate Vicinity' },
      { name: 'G.T.N. Arts College', dist: '4.5 km', time: '8 mins', note: 'Autonomous Institution' },
      { name: 'SSM Institute of Engineering', dist: '6.0 km', time: '11 mins', note: 'Top Engineering' }
    ]
  },
  {
    id: 'hospitals',
    category: 'Hospitals',
    tag: 'HEALTHCARE',
    title: 'Hospitals & Medical Care',
    desc: '24x7 emergency medical centers and multi-specialty hospitals for peace of mind.',
    image: '/projects/blue-hills/gallery_4.jpg',
    icon: HeartPulse,
    places: [
      { name: 'Dharani Hospital', dist: '2.8 km', time: '5 mins', note: 'Emergency Care' },
      { name: 'JCB Hospitals', dist: '3.2 km', time: '6 mins', note: 'Multi-Specialty' },
      { name: 'Dindigul Govt Medical College Hospital', dist: '4.8 km', time: '9 mins', note: 'Tertiary Care Center' }
    ]
  },
  {
    id: 'transit',
    category: 'Transit',
    tag: 'CONNECTIVITY',
    title: 'Transit & Highways',
    desc: 'Direct highway frontage on NH 383 connecting seamlessly to city and hills.',
    image: '/projects/blue-hills/gallery_5.jpg',
    icon: Train,
    places: [
      { name: 'Sirumalai Junction (NH 383)', dist: '2 mins', time: '2 mins', note: 'Direct Access' },
      { name: 'Dindigul Central Bus Stand', dist: '4.2 km', time: '5 mins', note: 'Major Transit Hub' },
      { name: 'Dindigul Railway Junction', dist: '5.1 km', time: '7 mins', note: 'Express Trains Hub' }
    ]
  },
  {
    id: 'dining',
    category: 'Dining',
    tag: 'LIFESTYLE & FOOD',
    title: 'Dining & City Hubs',
    desc: 'Authentic restaurants, family dining, and urban commercial hubs.',
    image: '/projects/luxury_amenity_clubhouse.jpg',
    icon: UtensilsCrossed,
    places: [
      { name: 'Prasad Cloud Kitchen', dist: '600 m', time: '2 mins', note: 'Quick Delivery' },
      { name: 'Rusiragam Family Restaurant', dist: '1.8 km', time: '4 mins', note: 'Fine Vegetarian' },
      { name: 'Famous Dindigul Biriyani Hub', dist: '3.5 km', time: '6 mins', note: 'Iconic Culinary Stop' }
    ]
  }
];

const GSquareLocation = ({ project, onOpenModal }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const activeCategory = locationCategories[activeIdx];
  const ActiveIcon = activeCategory.icon;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + locationCategories.length) % locationCategories.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % locationCategories.length);
  };

  return (
    <section id="location" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Manual Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                Connectivity & Growth · {project.city}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight mt-1">
              Location <span className="bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] bg-clip-text text-transparent">Highlights</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-xl">
              Strategically located on NH 383 near premier schools, universities, hospitals, and central transit hubs.
            </p>
          </div>

          {/* Navigation Arrows for Categories */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-[#2d66af] hover:text-white hover:border-[#2d66af] text-gray-700 flex items-center justify-center transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95"
              aria-label="Previous Category"
            >
              <ChevronLeft size={18} className="stroke-[2.5]" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-[#2d66af] hover:text-white hover:border-[#2d66af] text-gray-700 flex items-center justify-center transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95"
              aria-label="Next Category"
            >
              <ChevronRight size={18} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* 2-COLUMN LAYOUT: Left Stripe-style Accordion Slider + Right Data List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* LEFT SIDE: Full-Width Showcase on Mobile, Stripe-style Expanding Accordion Slider on Desktop */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* MOBILE ONLY: Single Full-Width Card (Never Cut-Off) */}
            <div className="block sm:hidden w-full h-[360px] rounded-2xl overflow-hidden relative shadow-xl border border-gray-200 bg-slate-900 group">
              <img
                src={locationCategories[activeIdx].image}
                alt={locationCategories[activeIdx].title}
                className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/35 pointer-events-none" />
              
              <div className="absolute top-4 left-4 right-4 z-10 text-white">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-white border border-white/25 shadow-xs mb-2">
                  {React.createElement(locationCategories[activeIdx].icon, { size: 12, className: 'text-blue-300' })}
                  <span>{locationCategories[activeIdx].tag}</span>
                </div>
                <h3 className="text-xl font-black text-white tracking-tight drop-shadow-md">
                  {locationCategories[activeIdx].title}
                </h3>
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-white">
                <div className="text-xs text-blue-200 font-medium">
                  {locationCategories[activeIdx].places.length} Premier Landmarks Nearby
                </div>
              </div>
            </div>

            {/* DESKTOP ONLY: Accordion Slider */}
            <div className="hidden sm:flex gap-2 sm:gap-3.5 h-[460px] lg:h-[500px] w-full items-stretch">
              {locationCategories.map((cat, idx) => {
                const isActive = idx === activeIdx;
                const Icon = cat.icon;

                if (isActive) {
                  // EXPANDED ACTIVE CARD (Matches Stripe Sessions Reference)
                  return (
                    <div
                      key={cat.id}
                      className="flex-[6] min-w-[200px] rounded-2xl sm:rounded-3xl overflow-hidden relative shadow-2xl transition-all duration-500 ease-out border-2 border-[#2d66af]/30 bg-slate-900 group"
                    >
                      {/* High-Res Background Category Image */}
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.88] contrast-[1.05]"
                      />

                      {/* Vignette Gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/35 pointer-events-none" />

                      {/* Top Overlay Content */}
                      <div className="absolute top-5 left-5 right-5 z-10 text-white">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-white border border-white/25 shadow-xs mb-2">
                          <Icon size={12} className="text-blue-300" />
                          <span>{cat.tag}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight drop-shadow-md">
                          {cat.title}
                        </h3>
                      </div>

                      {/* Bottom Info Strip on Active Card */}
                      <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between text-white">
                        <div className="text-xs text-blue-200 font-medium line-clamp-1 pr-2">
                          {cat.places.length} Premier Landmarks Nearby
                        </div>
                        <div className="hidden sm:flex px-3 py-1.5 rounded-xl bg-[#2d66af] text-white text-[11px] font-bold shadow-md shrink-0 items-center gap-1">
                          <span>Active Category</span>
                        </div>
                      </div>
                    </div>
                  );
                }

                // INACTIVE VERTICAL SLICE (Matches Stripe Sessions Reference)
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveIdx(idx)}
                    className="flex-[1] min-w-[48px] sm:min-w-[62px] rounded-2xl sm:rounded-3xl overflow-hidden relative cursor-pointer opacity-70 hover:opacity-100 transition-all duration-500 ease-out border border-gray-200/90 shadow-md hover:scale-[1.02] bg-slate-950 group"
                    aria-label={`Select ${cat.category}`}
                    title={`Click to view ${cat.category}`}
                  >
                    {/* Grayscale Cropped Image */}
                    <img
                      src={cat.image}
                      alt={cat.category}
                      className="w-full h-full object-cover filter grayscale contrast-[1.1] brightness-[0.65] group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-500"
                    />

                    {/* Dark Tint Overlay */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors pointer-events-none" />

                    {/* Vertical Category Tag Stack */}
                    <div className="absolute inset-0 flex flex-col items-center justify-between py-6 px-1 z-10 text-white pointer-events-none">
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xs group-hover:bg-[#2d66af] transition-colors">
                        <Icon size={15} />
                      </div>

                      {/* Rotated Vertical Text */}
                      <span 
                        className="text-xs sm:text-sm font-bold tracking-wider text-white uppercase whitespace-nowrap"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)'
                        }}
                      >
                        {cat.category}
                      </span>

                      <div className="w-1.5 h-1.5 rounded-full bg-white/50 group-hover:bg-blue-400 transition-colors" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Category Quick Pills at Bottom of Left Side */}
            <div className="flex flex-wrap items-center gap-2 pt-4">
              {locationCategories.map((cat, idx) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-[#2d66af] text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.category}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: CATEGORY DATA & DESTINATIONS LIST */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Active Category Information Card */}
            <div className="bg-gray-50/80 rounded-3xl p-6 sm:p-7 border border-gray-200/90 shadow-sm flex flex-col justify-between h-full">
              
              <div>
                {/* Header of Active Category Data */}
                <div className="flex items-center gap-3.5 pb-4 mb-5 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#2d66af] flex items-center justify-center shadow-xs shrink-0 border border-blue-200">
                    <ActiveIcon size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#2d66af]">
                      {activeCategory.tag}
                    </span>
                    <h3 className="text-xl font-black text-gray-950 tracking-tight">
                      {activeCategory.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-gray-600 mb-5 leading-relaxed">
                  {activeCategory.desc}
                </p>

                {/* List of Destinations in this Category */}
                <div className="space-y-3">
                  {activeCategory.places.map((place, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-3.5 rounded-2xl bg-white border border-gray-200/80 shadow-xs hover:border-[#2d66af]/40 hover:shadow-md transition-all duration-300 flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#2d66af] shrink-0" />
                          <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate group-hover:text-[#2d66af] transition-colors">
                            {place.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-1 pl-4">
                          <div className="flex items-center gap-1">
                            <Clock size={11} className="text-gray-400 shrink-0" />
                            <span>{place.time} drive</span>
                          </div>
                          <span>·</span>
                          <span className="text-gray-400 font-medium">{place.note}</span>
                        </div>
                      </div>

                      {/* Distance Pill */}
                      <span className="px-3 py-1.5 rounded-full text-xs font-black bg-blue-50 text-[#2d66af] border border-blue-200 shrink-0 shadow-2xs">
                        {place.dist}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions & Site Address */}
              <div className="pt-6 mt-6 border-t border-gray-200 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <button
                    onClick={() => onOpenModal(`Get Location Map & Directions: ${activeCategory.title}`)}
                    className="flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] transform hover:scale-102 active:scale-98"
                  >
                    <span>Get Detailed Route Map</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                {/* Micro Site Address bar */}
                <div className="p-3 rounded-xl bg-white border border-gray-200/70 flex items-center gap-2.5 text-xs text-gray-600">
                  <Navigation size={15} className="text-[#2d66af] shrink-0" />
                  <span className="truncate font-medium">{project.address}</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default GSquareLocation;
