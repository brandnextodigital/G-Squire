import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal';

const PricingTable = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUnit, setSelectedUnit] = useState('Unit Plan');

    const defaultPricingData = [
        {
            unitType: "Compact Villa Plot",
            area: "600 – 900 Sq.ft.",
            price: "₹ 6.9 Lakhs* Onwards",
        },
        {
            unitType: "Standard Villa Plot",
            area: "1,200 – 1,500 Sq.ft.",
            price: "₹ 13.8 Lakhs* Onwards",
        },
        {
            unitType: "Executive Villa Plot",
            area: "1,800 – 2,100 Sq.ft.",
            price: "₹ 20.7 Lakhs* Onwards",
        },
        {
            unitType: "Grand Estate Plot",
            area: "2,400+ Sq.ft.",
            price: "₹ 27.6 Lakhs* Onwards",
        }
    ];

    const pricingData = (project?.pricingTable?.length)
        ? project.pricingTable.map(p => ({
            unitType: p.type || p.unitType,
            area: p.size || p.dimension || p.area,
            price: p.price,
        }))
        : defaultPricingData;

    const handleOpenPlan = (unitType) => {
        setSelectedUnit(unitType);
        setIsModalOpen(true);
    };

    return (
        <section id="pricing" className="section-padding bg-white relative">
            <div className="lux-container">
                {/* Header Section */}
                <div className="text-center mb-16 animate-fade-up">
                    <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold mb-3 block">
                        TRANSPARENT VALUE
                    </span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading mb-4 leading-[1.1] text-luxury-black">
                        Pricing <span className="text-gold italic">Table</span>
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto font-sans">
                        Attractive pre-launch and early bird price sheets available on request.
                    </p>
                </div>

                {/* Mobile View: Luxury Cards */}
                <div className="md:hidden space-y-4 animate-fade-up animate-delay-1">
                    {pricingData.map((row, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-sm p-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-3 pb-2.5 border-b border-gray-100">
                                <div>
                                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Configuration</span>
                                    <span className="font-heading text-lg font-bold text-luxury-black">{row.unitType}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Starting Price</span>
                                    <span className="text-[15px] font-bold text-gold">{row.price}</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center text-sm mb-4 bg-[#fff0f5] px-3 py-2 rounded-sm">
                                <span className="text-gray-500 font-medium text-[12px] uppercase tracking-wider">Plot Area</span>
                                <span className="font-semibold text-luxury-black text-[13px]">{row.area}</span>
                            </div>
                            <button
                                onClick={() => handleOpenPlan(row.unitType)}
                                className="w-full py-3 text-xs font-bold tracking-wider inline-flex items-center justify-center gap-2 rounded-md bg-[var(--t2-brand-navy,#0C2340)] hover:bg-[var(--t2-brand-blue,#0284c7)] text-white transition-colors shadow-sm font-sans"
                            >
                                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13m0 0l-4-4m4 4l4-4M3 20h18" />
                                </svg>
                                <span>DOWNLOAD PRICE SHEET</span>
                            </button>
                        </div>
                    ))}
                </div>

                {/* Desktop-Style Table */}
                <div className="hidden md:block max-w-[70rem] mx-auto animate-fade-up animate-delay-1 overflow-x-auto hide-scroll">
                    <div className="min-w-[850px] border border-gray-200">
                        {/* Table Header */}
                        <div className="grid grid-cols-4 bg-[var(--t2-brand-navy,#0C2340)] text-white">
                            <div className="py-5 text-center font-normal text-lg border-r border-white/20 tracking-widest uppercase">
                                Plot Configuration
                            </div>
                            <div className="py-5 text-center font-normal text-lg border-r border-white/20 tracking-widest uppercase">
                                Plot Dimension / Area
                            </div>
                            <div className="py-5 text-center font-normal text-lg border-r border-white/20 tracking-widest uppercase">
                                Price Range
                            </div>
                            <div className="py-5 text-center font-normal text-lg tracking-widest uppercase">
                                Plan & Details
                            </div>
                        </div>

                        {/* Table Body */}
                        <div className="bg-white">
                            {pricingData.map((row, index) => (
                                <div 
                                    key={index} 
                                    className="grid grid-cols-4 items-center border-b border-gray-200 hover:bg-gray-50 transition-colors"
                                >
                                    <div className="py-6 px-4 text-center text-lg font-medium text-gray-700 border-r border-gray-200">
                                        {row.unitType}
                                    </div>
                                    <div className="py-6 px-4 text-center text-lg text-gray-600 border-r border-gray-200">
                                        {row.area}
                                    </div>
                                    <div className="py-6 px-4 text-center text-lg font-semibold text-gold border-r border-gray-200 whitespace-nowrap">
                                        {row.price}
                                    </div>
                                    <div className="py-5 px-4 flex justify-center">
                                        <button 
                                            onClick={() => handleOpenPlan(row.unitType)}
                                            className="py-2.5 px-5 text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md shadow-sm bg-[var(--t2-brand-navy,#0C2340)] hover:bg-[var(--t2-brand-blue,#0284c7)] text-white transition-all duration-300 cursor-pointer font-sans"
                                        >
                                            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13m0 0l-4-4m4 4l4-4M3 20h18" />
                                            </svg>
                                            <span className="leading-tight">
                                                Download Unit Plan
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <EnquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                projectTitle={project?.name}
                initialAction={`Download Plan - ${selectedUnit}`}
            />
        </section>
    );
};

export default PricingTable;
