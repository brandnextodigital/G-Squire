import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

const getAmenityIcon = (category = '') => {
    const cat = category.toLowerCase();
    if (cat.includes('sport')) {
        return (
            <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <circle cx="12" cy="12" r="4" />
            </svg>
        );
    }
    if (cat.includes('fitness')) {
        return (
            <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 7v10M18 7v10M4 9a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1V9zm12 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1V9zM8 12h8" />
            </svg>
        );
    }
    if (cat.includes('kid')) {
        return (
            <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="12" cy="6" r="3" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18l6-4 6 4M12 9v5" />
            </svg>
        );
    }
    if (cat.includes('well')) {
        return (
            <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
            </svg>
        );
    }
    if (cat.includes('nature') || cat.includes('env')) {
        return (
            <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8m0 0a5 5 0 10-5-5c0 2.5 2 5 5 5zm0 0a5 5 0 115-5c0 2.5-2 5-5 5z" />
            </svg>
        );
    }
    if (cat.includes('safe')) {
        return (
            <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        );
    }
    if (cat.includes('infra')) {
        return (
            <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 19L8 5m8 0l4 14M12 5v14" />
            </svg>
        );
    }
    return (
        <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10l9-7 9 7v11H3V10z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
        </svg>
    );
};

const AmenitiesIconGrid = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const defaultAmenities = [
        {
            title: "Jogging & Walking Track",
            tag: "Fitness",
            description: "Dedicated landscaped track with anti-skid paving amidst green avenues.",
            icon: getAmenityIcon('Fitness')
        },
        {
            title: "Children's Play Area",
            tag: "Kids",
            description: "Safe play zone featuring modern play equipment and open space.",
            icon: getAmenityIcon('Kids')
        },
        {
            title: "Blacktop Internal Roads",
            tag: "Infrastructure",
            description: "Wide blacktop internal roads with dedicated pedestrian walkways.",
            icon: getAmenityIcon('Infrastructure')
        },
        {
            title: "24x7 Security & CCTV",
            tag: "Safety",
            description: "Grand entrance gate with security cabin and round-the-clock surveillance.",
            icon: getAmenityIcon('Safety')
        }
    ];

    const majorAmenities = (project?.amenities?.length)
        ? project.amenities.map(a => ({
            title: a.name,
            tag: a.category || 'Community',
            description: a.desc || '',
            icon: getAmenityIcon(a.category)
        }))
        : defaultAmenities;

    return (
        <section id="amenities" className="section-padding bg-white relative overflow-hidden">
            <div className="lux-container">

                {/* Section Header */}
                <div className="text-center mb-10 sm:mb-16 animate-fade-up">
                    <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-3 block">
                        WORLD-CLASS LIVING
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.1] text-luxury-black mb-4">
                        Signature <span className="text-gold italic">Amenities</span>
                    </h2>
                    <p className="text-luxury-text text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
                        Immerse yourself in thoughtfully curated lifestyle features, landscaped parks, and community infrastructure designed for every generation.
                    </p>
                </div>

                {/* Amenities Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 animate-fade-up animate-delay-1">
                    {majorAmenities.map((amenity, index) => (
                        <div
                            key={index}
                            onClick={() => setIsModalOpen(true)}
                            className="p-3.5 sm:p-6 rounded-xl border border-pink-100 bg-[#fff0f5]/35 hover:bg-white hover:border-gold/40 hover:shadow-xl transition-all duration-500 flex flex-col justify-between group cursor-pointer"
                        >
                            <div>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-2 mb-2.5 sm:mb-4">
                                    <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-lg bg-white shadow-xs border border-gray-100 flex items-center justify-center text-[var(--t2-blue,#0284c7)] group-hover:scale-110 group-hover:bg-[var(--t2-blue,#0284c7)] group-hover:!text-white transition-all duration-500 [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-10 sm:[&>svg]:h-10 md:[&>svg]:w-11 md:[&>svg]:h-11">
                                        {amenity.icon}
                                    </div>
                                    <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-gray-400 group-hover:text-[var(--t2-blue,#0284c7)] transition-colors">
                                        {amenity.tag}
                                    </span>
                                </div>
                                <h4 className="text-[14px] sm:text-lg font-heading font-bold text-luxury-black mb-1 sm:mb-2 group-hover:text-[var(--t2-blue,#0284c7)] transition-colors leading-snug">
                                    {amenity.title}
                                </h4>
                                <p className="hidden sm:block text-xs text-gray-500 leading-relaxed font-sans">
                                    {amenity.description}
                                </p>
                            </div>

                            <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-gray-200/70 flex items-center justify-between sm:justify-start gap-1 text-[10px] sm:text-[11px] font-bold text-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                                <span>Learn More</span>
                                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-10 sm:mt-12 text-center">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn-gold w-full sm:w-auto max-w-full !py-3.5 !px-4 sm:!px-8 !text-[11px] sm:!text-xs font-bold !tracking-normal sm:!tracking-wider uppercase shadow-lg inline-flex items-center justify-center gap-2 cursor-pointer !whitespace-normal sm:!whitespace-nowrap text-center"
                    >
                        <span>Download Full Amenities Brochure</span>
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13m0 0l-4-4m4 4l4-4M3 20h18" />
                        </svg>
                    </button>
                </div>

            </div>

            <EnquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                projectTitle={project?.name}
                initialAction="Download Amenities Brochure"
            />
        </section>
    );
};

export default AmenitiesIconGrid;
