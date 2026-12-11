import React, { useState, useEffect, useCallback } from 'react';

const Gallery = ({ project }) => {
    const defaultSlides = [
        { id: 1, img: '/projects/artistic-enclave/site_1_web.jpg', title: "Aerial View", subtitle: "WIDE BLACKTOP ROADS & STREET LIGHTS" },
        { id: 2, img: '/projects/artistic-enclave/site_2_web.jpg', title: "Avenue Roads", subtitle: "TREE-LINED INTERNAL ROADS" },
        { id: 3, img: '/projects/artistic-enclave/site_3_web.jpg', title: "Ready-to-Build Plots", subtitle: "PLOTS MARKED WITH STONES & NUMBERS" },
        { id: 4, img: '/projects/artistic-enclave/site_4_web.jpg', title: "Landscaped Parks & Pathways", subtitle: "GREEN OPEN SPACES & WALKWAYS" },
        { id: 5, img: '/projects/artistic-enclave/site_5_web.jpg', title: "Landscaped Avenues", subtitle: "SHADY GREEN PARKS & WALKWAYS" }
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

    const prev = useCallback(() => {
        setCurrent((c) => (c - 1 + slides.length) % slides.length);
    }, [slides.length]);

    const next = useCallback(() => {
        setCurrent((c) => (c + 1) % slides.length);
    }, [slides.length]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prevIdx) => (prevIdx + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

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
                            className={`relative h-[260px] sm:h-[280px] lg:h-[300px] rounded-2xl overflow-hidden shadow-md border border-gray-200/80 ${
                                slide.offset > 0 ? 'hidden md:block' : 'block'
                            }`}
                        >
                            <img
                                src={slide.img}
                                alt={slide.title}
                                className="w-full h-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.15]"
                            />

                            {/* Bottom Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5 sm:p-6">
                                <div className="min-w-0">
                                    <h3 className="text-lg sm:text-xl font-heading !text-white font-semibold leading-snug drop-shadow-md line-clamp-1">
                                        {slide.title}
                                    </h3>
                                    <p className="text-[10px] sm:text-[11px] uppercase tracking-wider !text-white/80 font-sans mt-1 line-clamp-1">
                                        {slide.subtitle}
                                    </p>
                                </div>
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
        </section>
    );
};

export default Gallery;
