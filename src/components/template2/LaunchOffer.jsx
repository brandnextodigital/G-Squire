import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

const LaunchOffer = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const bannerImg = project?.offer?.image || '/projects/artistic-enclave/site_3_web.jpg';
    const city = project?.city || 'Tirunelveli';
    const startingPrice = project?.startingPrice || 'Rs. 6.9 Lakhs / Cent*';

    return (
        <section id="launch-offer" className="section-padding bg-gradient-to-b from-white via-[#fff0f5]/60 to-white relative overflow-hidden py-16 md:py-20">
            <div className="lux-container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="text-center mb-10 md:mb-12">
                    <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-3 block">
                        EXCLUSIVE VALUE SPOTLIGHT
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.15] text-luxury-black mb-3">
                        {city} is now <span className="text-gold italic">Ready for Luxury Living</span>
                    </h2>
                    <p className="text-luxury-text text-[14px] sm:text-base max-w-2xl mx-auto leading-relaxed">
                        Own your ready-to-build residential villa plot starting from <span className="text-gold font-bold">{startingPrice}</span> in a fully secured gated community.
                    </p>
                </div>

                {/* Creative Offer Banner Card */}
                <div 
                    onClick={() => setIsModalOpen(true)}
                    className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white cursor-pointer group transition-all duration-500 hover:shadow-[0_25px_50px_rgba(2,132,199,0.2)] hover:-translate-y-1"
                >
                    {/* Creative Image */}
                    <div className="relative h-[280px] sm:h-[380px] w-full overflow-hidden">
                        <img 
                            src={bannerImg} 
                            alt={`${project?.name} Spotlight`} 
                            className="w-full h-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.15] transition-transform duration-700 ease-out group-hover:scale-[1.02]" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/85 via-transparent to-transparent flex flex-col justify-end p-6 sm:p-8">
                            <span className="text-xs uppercase tracking-[0.25em] text-[#38bdf8] font-bold mb-1.5 drop-shadow">
                                {project?.offer?.tag || "Exclusive Value Offer"}
                            </span>
                            <h3 className="text-2xl sm:text-4xl font-heading !text-white font-bold drop-shadow-md">
                                {project?.name}
                            </h3>
                            <p className="text-sm sm:text-base !text-white/90 font-body drop-shadow">
                                {project?.subtitle || "Secured Villa Plot Community"}
                            </p>
                        </div>
                    </div>

                    {/* Bottom Floating Bar */}
                    <div className="p-4 sm:p-6 bg-[var(--t2-navy,#0C2340)] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
                        <div className="text-center sm:text-left">
                            <span className="text-[var(--t2-blue,#38bdf8)] uppercase text-[11px] font-bold tracking-widest block mb-0.5">
                                {project?.offer?.title || "Transparent Plot Pricing"}
                            </span>
                            <p className="text-sm sm:text-base font-semibold !text-white">
                                Starting Rate: <span className="text-[var(--t2-blue,#38bdf8)] font-bold text-base sm:text-lg">{startingPrice}</span> • <span className="!text-white font-bold">100% Vaastu Compliant</span>
                            </p>
                        </div>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsModalOpen(true);
                            }}
                            className="py-3 px-7 text-xs font-bold uppercase tracking-wider rounded-md bg-[var(--t2-blue,#0284c7)] hover:bg-white hover:text-[var(--t2-navy,#0C2340)] !text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 font-sans whitespace-nowrap shrink-0"
                        >
                            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                            </svg>
                            <span>REQUEST PRICE SHEET</span>
                        </button>
                    </div>
                </div>

            </div>

            <EnquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                projectTitle={project?.name}
                initialAction="Request Price Sheet"
            />
        </section>
    );
};

export default LaunchOffer;
