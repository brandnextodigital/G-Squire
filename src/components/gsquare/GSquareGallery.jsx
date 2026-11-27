import React, { useState, useEffect, useRef } from 'react';
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Maximize2,
  Sparkles,
  Play,
  Pause
} from 'lucide-react';

const GSquareGallery = ({ project, onOpenModal }) => {
  const images = project.assets?.gallery || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const thumbStripRef = useRef(null);
  const autoPlayTimerRef = useRef(null);

  const total = images.length;

  // Auto-advance slider
  useEffect(() => {
    if (!isAutoPlaying || isHovered || lightboxOpen || total <= 1) return;

    autoPlayTimerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, isHovered, lightboxOpen, total]);

  // Keep active thumbnail centered in the scroll strip without moving window scroll!
  useEffect(() => {
    if (!thumbStripRef.current) return;
    const container = thumbStripRef.current;
    const activeThumb = container.children[currentIndex];
    if (activeThumb) {
      const scrollLeft =
        activeThumb.offsetLeft - container.clientWidth / 2 + activeThumb.clientWidth / 2;
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  }, [currentIndex]);

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleThumbClick = (index) => {
    setCurrentIndex(index);
  };

  const openLightbox = (index = currentIndex) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  if (!images || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                Visual Tour · {project.city}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight mt-1">
              Project Gallery & <span className="bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] bg-clip-text text-transparent">Site Views</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-xl">
              Experience the scenic surroundings, road infrastructure, and pristine environment of {project.name}.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenModal('Download Complete Photo Gallery & Layout')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-md hover:shadow-lg transition-all cursor-pointer bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] transform hover:scale-102 active:scale-98"
            >
              <Download size={14} />
              <span>Download Gallery</span>
            </button>
          </div>
        </div>

        {/* MODERN & PREMIUM SHOWCASE (Matches User Reference Image) */}
        <div 
          className="space-y-4 sm:space-y-6"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          
          {/* 1. CINEMATIC MAIN HERO IMAGE VIEWPORT */}
          <div 
            onClick={() => openLightbox(currentIndex)}
            className="group relative w-full aspect-16/10 sm:aspect-16/9 lg:aspect-21/9 rounded-2xl sm:rounded-3xl lg:rounded-[32px] overflow-hidden shadow-2xl bg-slate-950 border border-gray-200/80 cursor-pointer"
          >
            {/* Active Image with Crossfade Transition */}
            <img
              key={currentImage.src}
              src={currentImage.src}
              alt={currentImage.caption || `${project.name} View ${currentIndex + 1}`}
              className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-103 filter brightness-[0.96] contrast-[1.04]"
              loading="lazy"
            />

            {/* Subtle Gradient Overlays for Readability & High-End Look */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none" />

            {/* Top Bar on Hero Image: Index Counter & Fullscreen Prompt */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between z-20 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold tracking-wider uppercase border border-white/15 shadow-md">
                <Sparkles size={13} className="text-amber-400" />
                <span>{String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              </div>

              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                <Maximize2 size={13} />
                <span>Click for Fullscreen</span>
              </div>
            </div>

            {/* Floating Left Navigation Arrow on Main Image */}
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-[#2d66af] backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-2xl hover:scale-110 active:scale-95 group/arrow"
              aria-label="Previous Photo"
            >
              <ChevronLeft size={22} className="stroke-[2.5] group-hover/arrow:-translate-x-0.5 transition-transform" />
            </button>

            {/* Floating Right Navigation Arrow on Main Image */}
            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/60 hover:bg-[#2d66af] backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-2xl hover:scale-110 active:scale-95 group/arrow"
              aria-label="Next Photo"
            >
              <ChevronRight size={22} className="stroke-[2.5] group-hover/arrow:translate-x-0.5 transition-transform" />
            </button>

            {/* Bottom Info Bar on Hero Image: Caption & Zoom Button */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex items-end justify-between z-20 pointer-events-none">
              <div className="max-w-xl text-white pr-4">
                <div className="text-[11px] font-bold uppercase tracking-widest text-blue-300 mb-1">
                  {project.name} · Real Estate Portfolio
                </div>
                <h3 className="text-base sm:text-xl lg:text-2xl font-black text-white drop-shadow-md leading-snug">
                  {currentImage.caption || `Panoramic Site Perspective ${currentIndex + 1}`}
                </h3>
              </div>

              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/20 hover:bg-[#2d66af] backdrop-blur-md border border-white/30 text-white flex items-center justify-center transition-colors pointer-events-auto cursor-pointer shadow-lg">
                <ZoomIn size={18} />
              </div>
            </div>

          </div>

          {/* 2. THUMBNAIL FILMSTRIP REEL (Exact Match to User Reference) */}
          <div className="relative pt-1 sm:pt-2">
            <div 
              ref={thumbStripRef}
              className="flex items-center gap-3 sm:gap-4 overflow-x-auto pb-3 pt-2 px-1 scroll-smooth no-scrollbar"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {images.map((img, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => handleThumbClick(idx)}
                    className={`relative w-28 sm:w-36 md:w-44 lg:w-48 shrink-0 aspect-16/10 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer text-left ${
                      isActive
                        ? 'ring-4 ring-[#2d66af] ring-offset-2 ring-offset-white border-2 border-[#2d66af] shadow-xl scale-[1.04] opacity-100 z-10'
                        : 'opacity-55 hover:opacity-100 border border-gray-200 hover:border-gray-400 shadow-xs hover:scale-102'
                    }`}
                    style={{ scrollSnapAlign: 'center' }}
                    aria-label={`View photo ${idx + 1}`}
                  >
                    <img
                      src={img.src}
                      alt={img.caption || `Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />

                    {/* Active highlight overlay with glowing bottom pill indicator */}
                    {isActive ? (
                      <div className="absolute inset-0 bg-[#2d66af]/10 border-b-4 border-[#2d66af] pointer-events-none" />
                    ) : (
                      <div className="absolute inset-0 bg-black/15 hover:bg-transparent transition-colors pointer-events-none" />
                    )}

                    {/* Small number badge */}
                    <div className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                      isActive ? 'bg-[#2d66af] text-white shadow-xs' : 'bg-black/60 text-white/90'
                    }`}>
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. EXPANDED PILL DOT INDICATORS (Exact Match to User Reference) */}
          <div className="flex items-center justify-center gap-2 pt-2 sm:pt-3">
            {images.map((_, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={idx}
                  onClick={() => handleThumbClick(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'w-8 sm:w-10 bg-[#2d66af] shadow-xs' 
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              );
            })}
          </div>

        </div>

      </div>

      {/* 4. FULLSCREEN LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-20 cursor-pointer shadow-xl border border-white/20 hover:scale-105"
            aria-label="Close Fullscreen"
          >
            <X size={22} />
          </button>

          {/* Prev button in lightbox */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 hover:bg-[#2d66af] text-white flex items-center justify-center transition-all z-20 cursor-pointer shadow-xl border border-white/20 hover:scale-110"
            aria-label="Previous Photo"
          >
            <ChevronLeft size={28} className="stroke-[2.5]" />
          </button>

          {/* Fullscreen Photo Content */}
          <div
            className="max-w-6xl max-h-[85vh] relative flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].caption}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            
            <div className="mt-4 text-center px-4">
              <div className="text-white text-base sm:text-lg font-bold">
                {images[currentIndex].caption}
              </div>
              <div className="text-xs text-blue-300 font-medium mt-1">
                Photo {currentIndex + 1} of {total} · {project.name}
              </div>
            </div>
          </div>

          {/* Next button in lightbox */}
          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 hover:bg-[#2d66af] text-white flex items-center justify-center transition-all z-20 cursor-pointer shadow-xl border border-white/20 hover:scale-110"
            aria-label="Next Photo"
          >
            <ChevronRight size={28} className="stroke-[2.5]" />
          </button>
        </div>
      )}

    </section>
  );
};

export default GSquareGallery;
