import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

const Rooms = ({ project }) => {
    const [current, setCurrent] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState('Master Plan');

    const layoutImg = project?.assets?.layoutPlan || '/projects/artistic-enclave/layout-plan.webp';
    const altPlotImg = project?.assets?.gallery?.[1]?.src || project?.assets?.gallery?.[0]?.src || layoutImg;
    const altPhaseImg = project?.assets?.gallery?.[2]?.src || layoutImg;

    const planCards = [
        {
            id: 'master-plan',
            title: 'Master Plan',
            img: layoutImg,
            action: 'View Master Plan'
        },
        {
            id: 'residential-plot',
            title: 'Residential Plot',
            img: altPlotImg,
            action: 'View Residential Plot Plan'
        },
        {
            id: 'avenue-layout',
            title: 'Avenue & Corner Plots',
            img: altPhaseImg,
            action: 'View Avenue & Corner Plot Layout'
        }
    ];

    const total = planCards.length;
    const prev = () => setCurrent((c) => (c - 1 + total) % total);
    const next = () => setCurrent((c) => (c + 1) % total);

    const visibleDesktopCards = [
        planCards[current % total],
        planCards[(current + 1) % total]
    ];

    const handleOpenForm = (card) => {
        setSelectedPlan(card.action || `View ${card.title}`);
        setIsModalOpen(true);
    };

    return (
        <section id="floor-plan" className="section-padding bg-[#fff0f5] relative overflow-hidden">
            <div className="lux-container">
                {/* Header Row matching Reference Style */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4 animate-fade-up">
                    <div>
                        <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-2 block">
                            MASTER PLANNED LAYOUTS
                        </span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.1] text-luxury-black">
                            Master <span className="text-gold italic">Plan</span>
                        </h2>
                    </div>

                    {/* Top Right Circular Nav Arrows */}
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                        <button
                            onClick={prev}
                            aria-label="Previous plan"
                            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-300 bg-white/80 hover:border-gold hover:text-gold text-luxury-black flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={next}
                            aria-label="Next plan"
                            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-300 bg-white/80 hover:border-gold hover:text-gold text-luxury-black flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Cards View: 2 cards side-by-side on tablet/desktop, 1 active card on mobile */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 animate-fade-up animate-delay-1">
                    {visibleDesktopCards.map((card, idx) => (
                        <div
                            key={`${card.id}-${idx}`}
                            onClick={() => handleOpenForm(card)}
                            className={`relative h-[280px] sm:h-[340px] lg:h-[380px] rounded-2xl overflow-hidden shadow-lg border border-gray-200/70 cursor-pointer group select-none ${
                                idx === 1 ? 'hidden md:block' : 'block'
                            }`}
                        >
                            {/* Blurred Background Layout Image */}
                            <img
                                src={card.img}
                                alt={`${project?.name || 'Project'} ${card.title}`}
                                className="w-full h-full object-cover filter blur-[8px] scale-110 transition-transform duration-700 group-hover:scale-115 pointer-events-none"
                            />

                            {/* Dark Navy Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/90 via-[#0C2340]/45 to-black/25 group-hover:via-[#0C2340]/55 transition-colors duration-500" />

                            {/* Centered Pill CTA Button */}
                            <div className="absolute inset-0 flex items-center justify-center p-4">
                                <span className="px-6 sm:px-7 py-3 rounded-full bg-[var(--t2-blue,#0284c7)] group-hover:bg-[var(--t2-navy,#0C2340)] text-white text-[11px] sm:text-xs font-bold uppercase tracking-widest shadow-xl inline-flex items-center gap-2 transition-all duration-300 group-hover:scale-105 font-sans">
                                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <span>VIEW PLAN</span>
                                </span>
                            </div>

                            {/* Bottom Left Large Serif Title */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading !text-white font-semibold tracking-wide drop-shadow-md">
                                    {card.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Dots */}
                <div className="flex items-center justify-center gap-2 mt-7">
                    {planCards.map((card, idx) => (
                        <button
                            key={card.id}
                            onClick={() => setCurrent(idx)}
                            aria-label={`Show ${card.title}`}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                current === idx
                                    ? 'w-7 bg-[var(--t2-blue,#0284c7)]'
                                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                            }`}
                        />
                    ))}
                </div>
            </div>

            <EnquiryModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                projectTitle={project?.name}
                initialAction={selectedPlan}
            />
        </section>
    );
};

export default Rooms;
