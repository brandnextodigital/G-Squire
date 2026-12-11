import React, { useState, useEffect, useRef } from 'react';
import EnquiryModal from './EnquiryModal';

const AboutUs = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalAction, setModalAction] = useState('Download Brochure');
    const [scrollProgress, setScrollProgress] = useState(0);
    const sectionRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const rect = sectionRef.current.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                const distance = windowHeight - rect.top;
                const totalDistance = windowHeight + rect.height;
                const progress = Math.max(0, Math.min(1, distance / totalDistance));
                setScrollProgress(progress);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Inner Move Parallax
    const innerMoveX_Back = -30 + scrollProgress * 60;
    const innerMoveY_Back = -20 + scrollProgress * 40;
    const innerMoveX_Front = 40 - scrollProgress * 80;
    const innerMoveY_Front = 30 - scrollProgress * 60;
    const zoomImg = 1.1 + scrollProgress * 0.15;

    const aboutImg1 = project?.assets?.aboutImage || project?.assets?.gallery?.[0]?.src || '/projects/artistic-enclave/site_1_web.jpg';
    const aboutImg2 = project?.assets?.aboutImageSecondary || project?.assets?.gallery?.[1]?.src || '/projects/artistic-enclave/site_2_web.jpg';

    const features = [
        { label: "Project", value: project?.name || "G Square Artistic Enclave" },
        { label: "Location", value: project?.location || "Madurai Road, Tirunelveli" },
        { label: "Type", value: project?.unitType || "Residential Villa Plots" },
        { label: "Structure", value: "Ready to Construct Layout" },
        { label: "Development", value: `${project?.area || "20 Acres"} | ${project?.units || "435 Units"}` },
        { label: "Approvals", value: project?.approval || "DTCP & TNRERA Approved" }
    ];

    return (
        <section id="about" ref={sectionRef} className="section-padding py-24 bg-white overflow-hidden">
            <div className="lux-container max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
                    
                    {/* Left Column: Overlapping Images (Uniform Size Model) */}
                    <div className="relative order-2 lg:order-1 hidden lg:block">
                        <div className="relative w-full max-w-[400px] h-[420px] mx-auto lg:max-w-[480px] lg:h-[500px] mb-8 lg:mb-0">
                            {/* Decorative Gold Frame */}
                            <div className="absolute top-[8%] right-[2%] w-[45%] h-[40%] lg:top-[12%] lg:right-[15px] lg:w-[240px] lg:h-[240px] border-[2px] border-gold lg:border-[3px] z-0 opacity-80"></div>
                            
                            {/* Back Image (Top-Left Window) */}
                            <div className="absolute top-0 left-0 w-[80%] h-[70%] lg:w-[340px] lg:h-[340px] overflow-hidden shadow-lg z-10 animate-fade-up">
                                <img 
                                    src={aboutImg2} 
                                    alt={`${project?.name} Community`} 
                                    className="w-full h-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.15] transition-transform duration-500 ease-out will-change-transform"
                                    style={{ 
                                        transform: `scale(${zoomImg + 0.1}) translate(${innerMoveX_Back}px, ${innerMoveY_Back}px)` 
                                    }}
                                />
                            </div>
                            
                            {/* Front Image (Bottom-Right Window) */}
                            <div className="absolute bottom-0 right-[2%] w-[80%] h-[70%] lg:-bottom-[10px] lg:-right-[10px] lg:w-[340px] lg:h-[340px] overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.25)] z-20 animate-fade-up animate-delay-1">
                                <img 
                                    src={aboutImg1} 
                                    alt="Luxury Villa Design" 
                                    className="w-full h-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.15] transition-transform duration-500 ease-out will-change-transform"
                                    style={{ 
                                        transform: `scale(${zoomImg + 0.15}) translate(${innerMoveX_Front}px, ${innerMoveY_Front}px)` 
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Structured Text content */}
                    <div className="order-1 lg:order-2 animate-fade-up">
                        <span className="font-condensed text-gold uppercase tracking-[0.3em] text-[13px] mb-3 block">
                            ABOUT {project?.name?.toUpperCase() || "THE PROJECT"}
                        </span>
                        
                        <h2 className="text-[32px] md:text-[40px] font-heading mb-5 leading-[1.2] text-luxury-black">
                            {project?.slug === 'blue-hills' ? (
                                <>
                                    Dindigul is now <br /> <span className="text-gold italic">Ready for Luxury Living</span>
                                </>
                            ) : (
                                <>
                                    Timeless Elegance, <br /> <span className="text-gold italic">Refined Living</span>
                                </>
                            )}
                        </h2>
                        
                        <div className="mb-6">
                            <p className="font-body text-[15px] text-luxury-text leading-[1.7] mb-6">
                                {project?.heroDesc || "Welcome to South India's finest secured plotted community, designed with contemporary infrastructure, 100% vaastu compliance, and world-class amenities for lifetime happiness."}
                            </p>
                        </div>

                        {/* Feature List */}
                        <div className="space-y-3 mb-8">
                            {features.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 group">
                                    <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <p className="font-body text-[15px] text-luxury-black font-medium tracking-wide">
                                        <span className="font-bold">{item.label}:</span> {item.value}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* RERA Details */}
                        <div className="mt-8 mb-6 p-4 rounded-sm border border-gold/30 bg-[#fff0f5] flex items-center gap-4 animate-fade-up animate-delay-2">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded bg-white p-2 border border-gold/20 shrink-0 shadow-sm flex items-center justify-center">
                                <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-gold">TNRERA Registered Project</p>
                                <p className="text-[13px] md:text-[14px] font-semibold text-luxury-black">{project?.reraId || "TNRERA/26/LO/4525/2025"}</p>
                                <p className="text-[11px] text-gray-500 font-medium">DTCP Approved Plotted Township | www.rera.tn.gov.in</p>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                            <button 
                                onClick={() => {
                                    setModalAction('Download Brochure (PDF)');
                                    setIsModalOpen(true);
                                }} 
                                className="btn-gold !flex !items-center !justify-center !gap-2 !px-5 sm:!px-8 !py-3.5 !text-[12px] md:!text-[13px] !font-medium !tracking-[0.05em] sm:!tracking-[0.1em] !w-full sm:!w-auto !whitespace-nowrap"
                            >
                                <svg className="w-4 h-4 shrink-0 relative z-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                <span className="relative z-10">DOWNLOAD BROCHURE</span>
                            </button>
                            <button 
                                onClick={() => {
                                    setModalAction('Download Payment Schedule');
                                    setIsModalOpen(true);
                                }} 
                                className="btn-gray !flex !items-center !justify-center !gap-2 !px-5 sm:!px-8 !py-3.5 !text-[12px] md:!text-[13px] !font-medium !tracking-[0.05em] sm:!tracking-[0.1em] !w-full sm:!w-auto !whitespace-nowrap"
                            >
                                <svg className="w-4 h-4 shrink-0 relative z-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="relative z-10">DOWNLOAD PAYMENT SCHEDULE</span>
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            <EnquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                projectTitle={project?.name}
                initialAction={modalAction}
            />
        </section>
    );
};

export default AboutUs;
