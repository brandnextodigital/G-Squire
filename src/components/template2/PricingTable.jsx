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
                <div className="text-center mb-10 md:mb-16 animate-fade-up">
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

                {/* Responsive Table View (Mobile, Tablet & Desktop) */}
                <div className="max-w-[70rem] mx-auto animate-fade-up animate-delay-1">
                    <div className="overflow-x-auto border border-gray-200 rounded-md shadow-sm">
                        <table className="w-full min-w-[580px] lg:min-w-[850px] border-collapse text-center">
                            <thead>
                                <tr className="bg-[var(--t2-brand-navy,#0C2340)] text-white">
                                    <th className="py-3.5 md:py-5 px-3 md:px-4 font-normal text-xs sm:text-sm md:text-lg border-r border-white/20 tracking-wider md:tracking-widest uppercase">
                                        Plot Configuration
                                    </th>
                                    <th className="py-3.5 md:py-5 px-3 md:px-4 font-normal text-xs sm:text-sm md:text-lg border-r border-white/20 tracking-wider md:tracking-widest uppercase">
                                        Plot Dimension / Area
                                    </th>
                                    <th className="py-3.5 md:py-5 px-3 md:px-4 font-normal text-xs sm:text-sm md:text-lg border-r border-white/20 tracking-wider md:tracking-widest uppercase">
                                        Price Range
                                    </th>
                                    <th className="py-3.5 md:py-5 px-3 md:px-4 font-normal text-xs sm:text-sm md:text-lg tracking-wider md:tracking-widest uppercase">
                                        Plan & Details
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {pricingData.map((row, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 md:py-6 px-3 md:px-4 text-xs sm:text-sm md:text-lg font-medium text-gray-700 border-r border-gray-200">
                                            {row.unitType}
                                        </td>
                                        <td className="py-4 md:py-6 px-3 md:px-4 text-xs sm:text-sm md:text-lg text-gray-600 border-r border-gray-200">
                                            {row.area}
                                        </td>
                                        <td className="py-4 md:py-6 px-3 md:px-4 text-xs sm:text-sm md:text-lg font-semibold text-gold border-r border-gray-200 whitespace-nowrap">
                                            {row.price}
                                        </td>
                                        <td className="py-3.5 md:py-5 px-3 md:px-4">
                                            <div className="flex justify-center">
                                                <button
                                                    onClick={() => handleOpenPlan(row.unitType)}
                                                    className="py-2 md:py-2.5 px-3 md:px-5 text-[10px] md:text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 md:gap-2 whitespace-nowrap rounded-md shadow-sm bg-[var(--t2-brand-navy,#0C2340)] hover:bg-[var(--t2-brand-blue,#0284c7)] text-white transition-all duration-300 cursor-pointer font-sans"
                                                >
                                                    <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13m0 0l-4-4m4 4l4-4M3 20h18" />
                                                    </svg>
                                                    <span className="leading-tight">
                                                        Download Unit Plan
                                                    </span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="md:hidden text-[11px] text-gray-400 text-center mt-2.5 font-sans">
                        Swipe horizontally to view full table details →
                    </p>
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
