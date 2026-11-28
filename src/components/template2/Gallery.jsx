import React, { useState, useEffect, useCallback } from 'react';

const Gallery = ({ project }) => {
    const defaultSlides = [
        { id: 1, img: '/projects/artistic-enclave/free/free_hero_villa.jpg', title: "Aerial View", subtitle: "WIDE BLACKTOP ROADS & STREET LIGHTS" },
        { id: 2, img: '/projects/artistic-enclave/free/free_plotted_land.jpg', title: "Avenue Roads", subtitle: "TREE-LINED INTERNAL ROADS" },
        { id: 3, img: '/projects/artistic-enclave/free/free_duplex_villa.jpg', title: "Ready-to-Build Plots", subtitle: "PLOTS MARKED WITH STONES & NUMBERS" },
        { id: 4, img: '/projects/artistic-enclave/free/free_clubhouse_pool.jpg', title: "Clubhouse & Amenities", subtitle: "RESORT STYLE COMMUNITY LIVING" },
        { id: 5, img: '/projects/artistic-enclave/free/free_community_avenue.jpg', title: "Landscaped Avenues", subtitle: "SHADY GREEN PARKS & WALKWAYS" }
    ];

    const slides = (project?.assets?.gallery?.length)
        ? project.assets.gallery.map((g, idx) => ({
            id: idx + 1,
            img: g.src,
            title: g.caption || `${project.name} Visual ${idx + 1}`,
            subtitle: project?.city ? `${project.name} • ${project.city}` : "ACTUAL SITE VISUALS"
        }))
        : defaultSlides;

    const [current, setCurrent] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [lightboxIdx, setLightboxIdx] = useState(0);

    const prev = useCallback(() => {
        setCurrent((c) => (c - 1 + slides.length) % slides.length);
    }, [slides.length]);

    const next = useCallback(() => {
        setCurrent((c) => (c + 1) % slides.length);
    }, [slides.length]);

    const openLightbox = (index) => {
        setLightboxIdx(index);
        setIsLightboxOpen(true);
    };

    const prevLightbox = useCallback(() => {
        setLightboxIdx((c) => (c - 1 + slides.length) % slides.length);
    }, [slides.length]);

    const nextLightbox = useCallback(() => {
        setLightboxIdx((c) => (c + 1) % slides.length);
    }, [slides.length]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isLightboxOpen) return;
            if (e.key === 'Escape') setIsLightboxOpen(false);
            if (e.key === 'ArrowLeft') prevLightbox();
            if (e.key === 'ArrowRight') nextLightbox();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, prevLightbox, nextLightbox]);

    useEffect(() => {
        if (isLightboxOpen) return;
        const timer = setInterval(() => {
            setCurrent((prevIdx) => (prevIdx + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isLightboxOpen, slides.length]);

    const visibleSlides = [0, 1, 2].map((offset) => {
        const idx = (current + offset) % slides.length;
        return { ...slides[idx], actualIndex: idx, offset };
    });

    return (
        <section id="gallery" className="section-padding bg-white overflow-hidden">
            <div className="lux-container">
                {/* Centered Header */}
                <div className="text-center mb-10 sm:mb-12 animate-fade-up">
                    <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-2.5 block">
                        VISUAL TOUR
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.1] text-luxury-black mb-3">
                        Project <span className="text-gold italic">Gallery</span>
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto font-sans">
                        Actual site images of {project?.name || "G Square"}
                        {project?.city ? `, ${project.city}` : ""}
                    </p>
                </div>

                {/* 3-Card Carousel Row (1 card on mobile, 3 on tablet/desktop) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 animate-fade-up animate-delay-1">
                    {visibleSlides.map((slide) => (
                        <div
                            key={`${slide.id}-${slide.offset}`}
                            onClick={() => openLightbox(slide.actualIndex)}
                            className={`relative h-[260px] sm:h-[280px] lg:h-[300px] rounded-2xl overflow-hidden cursor-pointer group shadow-md border border-gray-200/80 ${
                                slide.offset > 0 ? 'hidden md:block' : 'block'
                            }`}
                        >
                            <img
                                src={slide.img}
                                alt={slide.title}
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />

                            {/* Bottom Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end justify-between p-5 sm:p-6 gap-3">
                                <div className="min-w-0">
                                    <h3 className="text-lg sm:text-xl font-heading !text-white font-semibold leading-snug drop-shadow-md line-clamp-1">
                                        {slide.title}
                                    </h3>
                                    <p className="text-[10px] sm:text-[11px] uppercase tracking-wider !text-white/80 font-sans mt-1 line-clamp-1">
                                        {slide.subtitle}
                                    </p>
                                </div>

                                <span
                                    aria-hidden="true"
                                    className="w-10 h-10 rounded-full bg-[var(--t2-blue,#0284c7)] group-hover:bg-[var(--t2-navy,#0C2340)] text-white flex items-center justify-center shrink-0 shadow-lg transition-colors duration-300"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6m0 0v6m0-6l-7 7M9 21H3m0 0v-6m0 6l7-7" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Nav Controls (< dots >) */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <button
                        onClick={prev}
                        className="w-11 h-11 rounded-full border border-gray-300 hover:border-gold hover:text-gold text-luxury-black flex items-center justify-center transition-colors cursor-pointer bg-white shadow-xs"
                        title="Previous Image"
                        aria-label="Previous Image"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <div className="flex items-center gap-2">
                        {slides.map((s, idx) => (
                            <button
                                key={s.id}
                                onClick={() => setCurrent(idx)}
                                aria-label={`Go to image ${idx + 1}`}
                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                    current === idx
                                        ? 'w-7 bg-[var(--t2-blue,#0284c7)]'
                                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={next}
                        className="w-11 h-11 rounded-full border border-gray-300 hover:border-gold hover:text-gold text-luxury-black flex items-center justify-center transition-colors cursor-pointer bg-white shadow-xs"
                        title="Next Image"
                        aria-label="Next Image"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Fullscreen Lightbox */}
            {isLightboxOpen && (
                <div className="fixed inset-0 z-[150] bg-black/95 flex items-center justify-center p-4">
                    <button
                        onClick={() => setIsLightboxOpen(false)}
                        className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                        aria-label="Close Gallery"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <button
                        onClick={prevLightbox}
                        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                        aria-label="Previous Fullscreen Image"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
                        <img
                            src={slides[lightboxIdx]?.img}
                            alt={slides[lightboxIdx]?.title}
                            className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                        />
                        <p className="!text-white font-heading text-lg mt-4 text-center">
                            {slides[lightboxIdx]?.title}
                        </p>
                    </div>

                    <button
                        onClick={nextLightbox}
                        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                        aria-label="Next Fullscreen Image"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            )}
        </section>
    );
};

export default Gallery;
