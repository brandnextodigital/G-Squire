import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

const defaultVariantsData = [
    {
        id: "compact-plot",
        title: "Compact Villa Plot",
        category: "Compact",
        area: "600 – 900 Sq.ft.",
        price: "₹ 6.9 Lakhs* Onwards",
        rate: "₹ 1,584 / sq.ft.",
        block: "Phase 1 - Sector A",
        img: '/projects/artistic-enclave/layout-plan.webp',
        description: "Ideal compact villa plot layout with optimum frontage, perfect for stylish modern villas with lush garden sit-outs."
    },
    {
        id: "standard-plot",
        title: "Standard Villa Plot",
        category: "Standard",
        area: "1,200 – 1,500 Sq.ft.",
        price: "₹ 13.8 Lakhs* Onwards",
        rate: "₹ 1,584 / sq.ft.",
        block: "Phase 1 - Sector B",
        img: '/projects/artistic-enclave/layout-plan.webp',
        description: "Optimal standard residential plot configuration with wide avenue frontage, superior vaastu compliance, and easy vehicle access."
    },
    {
        id: "executive-plot",
        title: "Executive Villa Plot",
        category: "Executive",
        area: "1,800 – 2,100 Sq.ft.",
        price: "₹ 20.7 Lakhs* Onwards",
        rate: "₹ 1,584 / sq.ft.",
        block: "Phase 2 - Sector C",
        img: '/projects/artistic-enclave/layout-plan.webp',
        description: "Sprawling executive plot suited for grand independent duplex villas with private terrace garden and multi-car parking."
    },
    {
        id: "grand-plot",
        title: "Grand Estate Plot",
        category: "Estate",
        area: "2,400+ Sq.ft.",
        price: "₹ 27.6 Lakhs* Onwards",
        rate: "₹ 1,584 / sq.ft.",
        block: "Avenue Enclave",
        img: '/projects/artistic-enclave/layout-plan.webp',
        description: "Ultra-luxury premium estate plot offering supreme prestige, extensive frontage on 40ft blacktop avenue, and unmatched green surroundings."
    }
];

const Rooms = ({ project }) => {
    const [activeFilter, setActiveFilter] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState('Layout Plan');

    const layoutImg = project?.assets?.layoutPlan || '/projects/artistic-enclave/layout-plan.webp';
    const variantsData = (project?.pricingTable?.length)
        ? project.pricingTable.map((p, idx) => ({
            id: `plot-${idx}`,
            title: p.type || p.unitType,
            category: p.highlight || ["Compact", "Standard", "Executive", "Estate"][idx] || "Standard",
            area: p.size || p.dimension || p.area,
            price: p.price,
            rate: p.pricePerUnit || project?.pricePerSqFt || "Market Best Rate",
            block: `Phase ${Math.floor(idx / 2) + 1} - Sector ${String.fromCharCode(65 + idx)}`,
            img: layoutImg,
            description: `Optimal vaastu-compliant residential villa plot configuration in ${project?.name || 'G Square Township'}, with wide avenue frontage and easy vehicle access.`
        }))
        : defaultVariantsData;

    const filteredVariants = activeFilter === 'ALL'
        ? variantsData
        : variantsData.filter(v => v.title === activeFilter || v.category === activeFilter);

    const handleOpenForm = (title) => {
        setSelectedPlan(title || 'Layout Plan');
        setIsModalOpen(true);
    };

    return (
        <section id="floor-plan" className="section-padding bg-[#fff0f5] relative">
            <div className="lux-container">

                {/* Section Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6">
                    <div className="max-w-xl">
                        <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-2.5 block">
                            MASTER PLANNED LAYOUTS
                        </span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.1] text-luxury-black mb-3">
                            Plot <span className="text-gold italic">Layouts</span>
                        </h2>
                        <p className="text-luxury-text text-[14px] sm:text-[15px] md:text-base leading-relaxed">
                            Thoughtfully planned plotted community in {project?.city || "prime location"}. Explore approved layout diagrams, dimension charts, and boundary demarcations.
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        {['ALL', 'Compact', 'Standard', 'Executive', 'Estate'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                                    activeFilter === filter
                                        ? 'bg-[var(--t2-brand-color,#1b4b8a)] text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                {filter === 'ALL' ? 'All Plans (4)' : filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 4 Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {filteredVariants.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group"
                        >
                            {/* Card Top Header */}
                            <div className="p-4 sm:p-5 pb-3.5 border-b border-gray-100">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold bg-[#fff0f5] px-2.5 py-0.5 rounded-full border border-pink-100">
                                        {item.block}
                                    </span>
                                    <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider">
                                        DTCP Approved
                                    </span>
                                </div>
                                <h3 className="font-heading text-2xl font-bold text-luxury-black mb-2">
                                    {item.title}
                                </h3>
                                <div className="flex items-center justify-between text-xs bg-[#fff0f5] px-3 py-1.5 rounded-md border border-pink-100/70">
                                    <span className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider">Starting Rate</span>
                                    <span className="text-[13px] font-bold text-gold whitespace-nowrap">{item.price}</span>
                                </div>
                            </div>

                            {/* Plan Image Container - Blurred Old Image with Lock Overlay */}
                            <div
                                onClick={() => handleOpenForm(item.title)}
                                className="relative h-[200px] bg-[#fafafa] flex items-center justify-center p-3 cursor-pointer overflow-hidden border-b border-gray-100 group/img select-none"
                            >
                                <img
                                    src={item.img}
                                    alt={`${item.title} Layout Plan`}
                                    className="w-full h-full object-contain filter blur-[5px] scale-105 transition-all duration-500 group-hover/img:scale-110 pointer-events-none"
                                />

                                {/* Lock / Request Plan Overlay */}
                                <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center p-3 text-center transition-colors group-hover/img:bg-black/35 backdrop-blur-[1px]">
                                    <div className="w-10 h-10 rounded-full bg-white/95 shadow-md flex items-center justify-center mb-2 text-[var(--t2-brand-color,#1b4b8a)] group-hover/img:scale-110 transition-transform">
                                        <svg className="w-5 h-5 text-[var(--t2-brand-color,#1b4b8a)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <span className="bg-[var(--t2-brand-color,#1b4b8a)] text-white font-bold text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1 group-hover/img:bg-[var(--t2-brand-dark,#12315c)] transition-colors">
                                        Unlock Plot Layout
                                    </span>
                                </div>
                            </div>

                            {/* Details & Specs */}
                            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md mb-3 text-xs border border-gray-200/60">
                                        <span className="text-gray-500 uppercase tracking-wider font-semibold text-[11px]">Plot Area</span>
                                        <span className="font-bold text-luxury-black text-xs">{item.area}</span>
                                    </div>

                                    <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-2 mb-4 font-sans">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-2 mt-auto">
                                    <button
                                        onClick={() => handleOpenForm(item.title)}
                                        className="py-2.5 px-2 bg-gray-100 hover:bg-gray-200 text-[var(--t2-brand-navy,#0C2340)] rounded-md text-[11px] font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer font-sans whitespace-nowrap"
                                    >
                                        <svg className="w-3.5 h-3.5 shrink-0 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                        <span>View Plan</span>
                                    </button>
                                    <button
                                        onClick={() => handleOpenForm(item.title)}
                                        className="py-2.5 px-2 bg-[var(--t2-brand-blue,#0284c7)] hover:bg-[var(--t2-brand-navy,#0C2340)] text-white rounded-md text-[11px] font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm font-sans whitespace-nowrap"
                                    >
                                        <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                        <span>Download</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA Banner */}
                <div className="mt-12 p-6 md:p-8 bg-white rounded-2xl border border-pink-200/60 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                        <h4 className="text-xl md:text-2xl font-heading font-bold text-luxury-black mb-1.5">
                            Looking for Detailed Boundary Maps & Master Plans?
                        </h4>
                        <p className="text-sm md:text-base text-gray-600 font-sans">
                            Download the official {project?.name} brochure with plot demarcations, layout sanctions, and road widths.
                        </p>
                    </div>
                    <button
                        onClick={() => handleOpenForm('Complete Master Layout Plan')}
                        className="btn-gold !flex items-center justify-center gap-2 !py-3.5 !px-8 text-xs md:text-sm font-bold tracking-wider whitespace-nowrap shrink-0 shadow-lg cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        DOWNLOAD ALL PLANS (PDF)
                    </button>
                </div>

            </div>

            <EnquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                projectTitle={project?.name}
                initialAction={`Download ${selectedPlan}`}
            />
        </section>
    );
};

export default Rooms;
