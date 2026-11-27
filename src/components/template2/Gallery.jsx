import React, { useState, useEffect, useCallback, useRef } from 'react';

const Gallery = ({ project }) => {
    const defaultSlides = [
        { id: 1, img: '/projects/artistic-enclave/free/free_hero_villa.jpg', title: "Grand Modern Villa Architecture", tag: "ARCHITECTURE" },
        { id: 2, img: '/projects/artistic-enclave/free/free_plotted_land.jpg', title: "Expansive Green Residential Plotted Community", tag: "PLOTS" },
        { id: 3, img: '/projects/artistic-enclave/free/free_duplex_villa.jpg', title: "Contemporary Duplex Villa Living", tag: "VILLA" },
        { id: 4, img: '/projects/artistic-enclave/free/free_clubhouse_pool.jpg', title: "Resort Clubhouse & Swimming Pool Amenities", tag: "AMENITIES" },
        { id: 5, img: '/projects/artistic-enclave/free/free_community_avenue.jpg', title: "Paved Internal Avenues & Shady Trees", tag: "LIFESTYLE" },
        { id: 6, img: '/projects/artistic-enclave/site_1_web.jpg', title: "Aerial View of G Square Artistic Enclave", tag: "SITE" },
        { id: 7, img: '/projects/artistic-enclave/site_2_web.jpg', title: "Secured Gated Community Layout & Parks", tag: "SITE" },
        { id: 8, img: '/projects/artistic-enclave/site_3_web.jpg', title: "Wide Bitumen Roads & Avenue Plantations", tag: "SITE" }
    ];

    const slides = (project?.assets?.gallery?.length)
        ? project.assets.gallery.map((g, idx) => ({
            id: idx + 1,
            img: g.src,
            title: g.caption || `${project.name} Visual ${idx + 1}`,
            tag: idx % 2 === 0 ? "ARCHITECTURE" : "LIFESTYLE"
        }))
        : defaultSlides;

    const [current, setCurrent] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const thumbRef = useRef(null);
    const isInitialMount = useRef(true);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        if (thumbRef.current) {
            const container = thumbRef.current;
            const activeThumb = container.children[current];
            
            if (activeThumb) {
                const scrollLeft = activeThumb.offsetLeft - (container.offsetWidth / 2) + (activeThumb.offsetWidth / 2);
                container.scrollTo({
                    left: scrollLeft,
                    behavior: 'smooth'
                });
            }
        }
    }, [current]);

    const goTo = useCallback((index) => {
        if (animating) return;
        setAnimating(true);
        setCurrent(index);
        setTimeout(() => setAnimating(false), 500);
    }, [animating]);

    const prev = useCallback(() => {
        goTo((current - 1 + slides.length) % slides.length);
    }, [current, goTo, slides.length]);

    const next = useCallback(() => {
        goTo((current + 1) % slides.length);
    }, [current, goTo, slides.length]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isLightboxOpen) return;
            if (e.key === 'Escape') setIsLightboxOpen(false);
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, prev, next]);

    useEffect(() => {
        if (isLightboxOpen) return;
        const timer = setInterval(() => {
            setCurrent(prevIdx => (prevIdx + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isLightboxOpen, slides.length]);

    return (
        <section id="gallery" className="section-padding bg-[#111827] text-white overflow-hidden">
            <div className="lux-container">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-6">
                    <div>
                        <span className="text-[#38bdf8] uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-2.5 block">
                            VISUAL TOUR
                        </span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.1] !text-white">
                            Project <span className="text-[#38bdf8] italic">Gallery</span>
                        </h2>
                    </div>

                    {/* Nav Controls */}
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={prev}
                            className="w-12 h-12 rounded-full border border-white/20 hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
                            title="Previous Image"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button 
                            onClick={next}
                            className="w-12 h-12 rounded-full border border-white/20 hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
                            title="Next Image"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Main Hero Slider */}
                <div 
                    onClick={() => setIsLightboxOpen(true)}
                    className="relative h-[340px] sm:h-[480px] lg:h-[600px] w-full rounded-2xl overflow-hidden cursor-pointer group shadow-2xl border border-white/10"
                >
                    <img 
                        src={slides[current]?.img} 
                        alt={slides[current]?.title} 
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6 sm:p-10">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#38bdf8] mb-1">
                            {slides[current]?.tag}
                        </span>
                        <h3 className="text-xl sm:text-3xl font-heading !text-white font-bold drop-shadow-md">
                            {slides[current]?.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-2 text-xs !text-white/80 font-sans">
                            <span>Click to expand full screen</span>
                            <svg className="w-4 h-4 text-[#38bdf8]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Thumbnails Row */}
                <div 
                    ref={thumbRef}
                    className="flex gap-3 sm:gap-4 overflow-x-auto py-6 mt-2 hide-scroll select-none"
                >
                    {slides.map((s, idx) => (
                        <div 
                            key={s.id}
                            onClick={() => goTo(idx)}
                            className={`relative shrink-0 w-24 h-16 sm:w-32 sm:h-20 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 border-2 ${
                                current === idx ? 'border-gold scale-105 shadow-lg' : 'border-white/20 opacity-60 hover:opacity-100'
                            }`}
                        >
                            <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>

            </div>

            {/* Fullscreen Lightbox */}
            {isLightboxOpen && (
                <div className="fixed inset-0 z-[150] bg-black/95 flex items-center justify-center p-4">
                    <button 
                        onClick={() => setIsLightboxOpen(false)}
                        className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <button 
                        onClick={prev}
                        className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
                        <img 
                            src={slides[current]?.img} 
                            alt={slides[current]?.title}
                            className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl" 
                        />
                        <p className="text-white font-heading text-lg mt-4 text-center">
                            {slides[current]?.title}
                        </p>
                    </div>

                    <button 
                        onClick={next}
                        className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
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
