import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

const ProjectHighlights = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const highlights = project?.highlights?.length ? project.highlights.slice(0, 4).map(h => ({
        title: `${h.number} ${h.unit} ${h.label}`,
        desc: h.desc,
        icon: (
            <svg className="w-10 h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
        )
    })) : [
        {
            title: `${project?.area || "20 Acres"} Expansive Community`,
            desc: "Grand secured township with wide blacktop roads",
            icon: (
                <svg className="w-10 h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M8 21L5 3h14l-3 18H8z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 7v2m0 4v2"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M2 21h20"/>
                </svg>
            )
        },
        {
            title: `${project?.units || "435 Units"} Premium Villa Plots`,
            desc: "Ready to construct with immediate registration",
            icon: (
                <svg className="w-10 h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 9.75L12 3l9 6.75V21H3V9.75z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 21V12h6v9"/>
                </svg>
            )
        },
        {
            title: "World-Class Amenities",
            desc: "Landscaped parks, sports courts and community avenues",
            icon: (
                <svg className="w-10 h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M2 20h20"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 20V10l4-4 4 4V8l4-4 4 4v12"/>
                    <circle cx="12" cy="6" r="1.2" strokeWidth="1" fill="currentColor"/>
                </svg>
            )
        },
        {
            title: "DTCP & TNRERA Approved",
            desc: "100% clear titles with bank loan approvals",
            icon: (
                <svg className="w-10 h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
            )
        }
    ];

    return (
        <section id="highlights" className="section-padding bg-[#fff0f5] relative overflow-hidden">
            <div className="lux-container relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-12 md:mb-20 animate-fade-up">
                    <div className="max-w-xl text-center md:text-left">
                        <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-2.5 block">
                            PROJECT ADVANTAGES
                        </span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading text-luxury-black leading-[1.1]">
                            Project <span className="text-gold italic">Highlights</span>
                        </h2>
                    </div>
                    <div className="hidden md:block">
                        <button onClick={() => setIsModalOpen(true)} className="btn-gold !flex items-center justify-center gap-3 whitespace-nowrap">
                            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>Schedule a Site Visit</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 animate-fade-up animate-delay-2">
                    {highlights.map((item, index) => (
                        <div 
                            key={index} 
                            onClick={() => setIsModalOpen(true)}
                            className="group bg-white rounded-[4px] min-h-[220px] p-6 lg:p-8 flex flex-col items-center justify-center text-center transition-all duration-500 hover:bg-[var(--t2-brand-color,#1b4b8a)] hover:-translate-y-2 cursor-pointer shadow-sm"
                        >
                            <div className="flex flex-col items-center justify-center transition-transform duration-500 group-hover:-translate-y-1">
                                <div className="text-[var(--t2-blue,#0284c7)] group-hover:!text-white transition-colors duration-500 mb-5">
                                    {item.icon}
                                </div>
                                <h4 className="text-[17px] lg:text-[18px] font-heading font-bold text-[var(--t2-navy,#0C2340)] group-hover:!text-white transition-colors duration-500 tracking-wide px-2 leading-tight mb-2">
                                    {item.title}
                                </h4>
                                {item.desc && (
                                    <p className="text-xs text-gray-500 group-hover:!text-white/90 transition-colors duration-500 font-sans line-clamp-2">
                                        {item.desc}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <EnquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                projectTitle={project?.name}
                initialAction="Schedule Site Visit"
            />
        </section>
    );
};

export default ProjectHighlights;
