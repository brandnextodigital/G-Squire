import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

// Clean, high-resolution royalty-free location images
const schoolImg = '/projects/artistic-enclave/free/free_school.jpg';
const hospitalImg = '/projects/artistic-enclave/free/free_hospital.jpg';
const roadImg = '/projects/artistic-enclave/free/free_highway.jpg';
const entertainmentImg = '/projects/artistic-enclave/free/free_shopping.jpg';

const LocationHighlights = ({ project }) => {
    // Helper to extract and merge all places from project.locationHighlights matching category keywords
    const getPlacesFor = (regex, fallback) => {
        if (!project?.locationHighlights?.length) return fallback;
        const matched = project.locationHighlights.filter(c => regex.test(c.category));
        if (!matched.length) return fallback;
        const merged = [];
        const seen = new Set();
        for (const cat of matched) {
            for (const place of cat.places || []) {
                if (!seen.has(place.name)) {
                    seen.add(place.name);
                    merged.push(place);
                }
            }
        }
        return merged.length ? merged : fallback;
    };

    const schoolPlaces = getPlacesFor(/school|college|education/i, [
        { name: "Amrita Vidyalayam CBSE School", dist: "35 M (Adjoining)" },
        { name: "Vedic Vidyashram CBSE School", dist: "1.3 Km" },
        { name: "Rose Mary Matric Higher Sec School", dist: "3.2 Km" },
        { name: "Thamirabharani Engineering College", dist: "2.9 Km" },
        { name: "St. Xavier's College", dist: "5.5 Km" }
    ]);

    const hospitalPlaces = getPlacesFor(/hospital|care|health/i, [
        { name: "Santhosh Hospitals", dist: "800 M" },
        { name: "Kaveri Hospital", dist: "4.5 Km" },
        { name: "ESIC Hospital", dist: "5.6 Km" },
        { name: "Govt Medical College Hospital", dist: "7.0 Km" }
    ]);

    const transitPlaces = getPlacesFor(/transit|highway|hub|rail|station|airport|bus/i, [
        { name: "Madurai Road NH 44", dist: "600 M" },
        { name: "Thachanallur Bus Stand", dist: "2.0 Km" },
        { name: "Tirunelveli Railway Junction", dist: "5.0 Km" },
        { name: "ELCOT IT Park (Gangaikondan)", dist: "15.0 Km" }
    ]);

    const leisurePlaces = getPlacesFor(/shopping|leisure|dining|restaurant|hotel|entertainment|landmark/i, [
        { name: "City Centre Mall", dist: "3.5 Km" },
        { name: "Big Bazaar Shopping Complex", dist: "4.0 Km" },
        { name: "INOX Multiplex", dist: "4.8 Km" },
        { name: "Commercial & Business Hub", dist: "3.0 Km" }
    ]);

    const locations = [
        {
            id: 1,
            title: "Schools & Colleges",
            img: schoolImg,
            tag: "EDUCATION",
            places: schoolPlaces,
            icon: (
                <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            )
        },
        {
            id: 2,
            title: "Hospitals & Care",
            img: hospitalImg,
            tag: "HEALTHCARE",
            places: hospitalPlaces,
            icon: (
                <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 10h6M12 7v6" />
                </svg>
            )
        },
        {
            id: 3,
            title: "Transit & Highways",
            img: roadImg,
            tag: "CONNECTIVITY",
            places: transitPlaces,
            icon: (
                <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
            )
        },
        {
            id: 4,
            title: "Shopping & Leisure",
            img: entertainmentImg,
            tag: "ENTERTAINMENT",
            places: leisurePlaces,
            icon: (
                <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
            )
        }
    ];

    const [activeId, setActiveId] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="location" className="section-padding bg-[#fff0f5] overflow-hidden">
            <div className="lux-container">
                {/* Header Section */}
                <div className="text-center mb-16 animate-fade-up">
                    <span className="text-gold uppercase tracking-[0.3em] text-[13px] font-bold mb-3 block">
                        UNRIVALED CONNECTIVITY
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.1] text-luxury-black max-w-2xl mx-auto">
                        Location <span className="text-gold italic">Highlights</span>
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto mt-3 font-sans">
                        Strategically situated in {project?.location || "prime location"}, with top institutions and arterial highways within minutes.
                    </p>
                </div>

                {/* Bento Style Expandable Image Accordion */}
                <div className="flex flex-col lg:flex-row gap-4 w-full h-auto lg:h-[500px] animate-fade-up animate-delay-1">
                    {locations.map((loc) => {
                        const isActive = activeId === loc.id;
                        return (
                            <div 
                                key={loc.id}
                                onMouseEnter={() => setActiveId(loc.id)}
                                onClick={() => setActiveId(loc.id)}
                                className={`group relative flex flex-col lg:flex-row transition-all duration-700 ease-in-out cursor-pointer overflow-hidden rounded-xl border border-gray-200/80 ${
                                    isActive ? 'lg:flex-[3.2]' : 'lg:flex-1'
                                }`}
                            >
                                {/* Image Part with crisp natural photo colors */}
                                <div className={`relative h-[220px] sm:h-[260px] lg:h-full w-full shrink-0 overflow-hidden bg-gray-100 ${
                                    isActive ? 'lg:w-[210px] lg:min-w-[190px]' : 'lg:w-full'
                                }`}>
                                    <img 
                                        src={loc.img} 
                                        alt={loc.title}
                                        className={`w-full h-full object-cover transition-transform duration-1000 ${
                                            isActive ? 'scale-105' : 'scale-100'
                                        }`}
                                    />
                                    {/* Dark gradient overlay so white text is always clearly visible */}
                                    <div className={`absolute inset-0 transition-colors duration-500 ${
                                        isActive ? 'bg-gradient-to-t from-black/80 via-black/50 to-black/25' : 'bg-gradient-to-t from-black/75 via-black/40 to-black/20'
                                    }`}></div>
                                    
                                    <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-500 p-4 text-center">
                                        <h3 className="!text-white font-heading text-xl sm:text-2xl lg:text-3xl tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                                            {loc.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Info Div (Slides out when active) */}
                                <div className={`bg-white transition-all duration-500 ease-in-out overflow-hidden flex flex-col justify-center items-start min-w-0 ${
                                    isActive 
                                        ? 'w-full px-4 sm:px-6 max-h-[700px] py-5 lg:max-h-none lg:flex-1 lg:h-full lg:py-4' 
                                        : 'w-full px-0 max-h-0 py-0 lg:max-h-none lg:flex-none lg:w-0 lg:h-full'
                                }`}>
                                    <div className={`w-full transition-opacity duration-500 delay-150 ${
                                        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                                    }`}>
                                        <div className="mb-2">
                                            {loc.icon}
                                        </div>
                                        <div className="w-10 h-[2px] bg-gold mb-2"></div>
                                        
                                        <span className="text-gold text-[10px] sm:text-[11px] font-bold tracking-[0.2em] mb-1 block uppercase">
                                            {loc.tag}
                                        </span>
                                        <h4 className="text-base sm:text-lg lg:text-xl font-heading text-luxury-black mb-2.5 font-bold leading-tight">
                                            Nearby {loc.title}
                                        </h4>
                                        
                                        <div className="space-y-1.5 w-full lg:max-h-[310px] lg:overflow-y-auto pr-1">
                                            {loc.places.map((place, pIdx) => (
                                                <div key={pIdx} className="flex flex-row items-center justify-between gap-3 group/item border-b border-gray-100 pb-1 last:border-0 w-full">
                                                    <span className="text-[12px] sm:text-[13px] text-gray-700 font-sans group-hover/item:text-luxury-black transition-colors duration-300 truncate">
                                                        {place.name}
                                                    </span>
                                                    <span className="text-[11px] sm:text-[12px] font-bold text-gold font-sans whitespace-nowrap shrink-0">
                                                        {place.dist || place.time}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer Action Row */}
                <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 animate-fade-up">
                    <button onClick={() => setIsModalOpen(true)} className="btn-gold !flex items-center justify-center gap-2 sm:gap-3 !px-4 sm:!px-7 !whitespace-normal sm:!whitespace-nowrap text-center w-full md:w-auto">
                        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span>Request Route Map & Location Deck</span>
                    </button>
                </div>
            </div>

            <EnquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                projectTitle={project?.name}
                initialAction="Request Location Deck"
            />
        </section>
    );
};

export default LocationHighlights;
