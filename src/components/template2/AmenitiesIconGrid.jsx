import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

const AmenitiesIconGrid = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // 12 Signature Major Amenities from Master Layout
    const majorAmenities = [
        {
            title: "Clubhouse & Recreation Hub",
            tag: "Club Amenity",
            description: "Grand community clubhouse with indoor games and executive lounge.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            title: "Outdoor Fitness Stations",
            tag: "Wellness",
            description: "State-of-the-art open-air gym equipped with multi-station workout gear.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 7v10M18 7v10M4 9a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1V9zm12 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1V9zM8 12h8" />
                </svg>
            )
        },
        {
            title: "Jogging & Walking Track",
            tag: "Sports",
            description: "Dedicated landscaped track with anti-skid paving amidst lush green avenues.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        },
        {
            title: "Multipurpose Sports Court",
            tag: "Sports",
            description: "All-weather marked court for badminton, basketball practice, and volleyball.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <circle cx="12" cy="12" r="4" />
                </svg>
            )
        },
        {
            title: "Children's Play Park",
            tag: "Kids",
            description: "Safe rubber-matted play zone featuring modern jungle gym, slides, and swings.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="6" r="3" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18l6-4 6 4M12 9v5" />
                </svg>
            )
        },
        {
            title: "Gazebo Seating & Sit-Outs",
            tag: "Leisure",
            description: "Shaded designer pergolas and gazebos nestled amidst aromatic flowering shrubs.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10l9-7 9 7v11H3V10z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
                </svg>
            )
        },
        {
            title: "Senior Citizens Corner",
            tag: "Community",
            description: "Quiet relaxation plaza with reflexology pathway and ergonomic benches.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                </svg>
            )
        },
        {
            title: "Avenue Tree Plantations",
            tag: "Greenery",
            description: "Shaded green corridors with flowering plants along all major interior roads.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8m0 0a5 5 0 10-5-5c0 2.5 2 5 5 5zm0 0a5 5 0 115-5c0 2.5-2 5-5 5z" />
                </svg>
            )
        },
        {
            title: "Blacktop Wide Internal Roads",
            tag: "Infrastructure",
            description: "Engineered 40ft & 30ft tar roads with underground storm water drainage.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 19L8 5m8 0l4 14M12 5v14" />
                </svg>
            )
        },
        {
            title: "24x7 Security & CCTV",
            tag: "Safety",
            description: "Grand entrance arch with security cabin and round-the-clock surveillance.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
            )
        },
        {
            title: "LED Street Lighting",
            tag: "Infrastructure",
            description: "Energy-efficient LED street lights illuminating every avenue and pathway.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
                </svg>
            )
        },
        {
            title: "Underground EB & Water Lines",
            tag: "Infrastructure",
            description: "Concealed electricity conduits and individual water connection provisions.",
            icon: (
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        }
    ];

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
                        Immerse yourself in thoughtfully curated lifestyle features, recreational parks, and community infrastructure designed for every generation.
                    </p>
                </div>

                {/* 12 Amenities Grid (2 per row on mobile, 2 on sm, 3 on lg, 4 on xl) */}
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
