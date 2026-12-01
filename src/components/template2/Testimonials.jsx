import React, { useState } from 'react';

const defaultTestimonials = [
    {
        id: 1,
        name: "M. Mani",
        role: "G Square Customer",
        quote: "Purchased a villa plot in G Square. The complete documentation and registration process was seamless. The amenities and road infrastructure are world-class, delivering true value for investment.",
        rating: 5,
    },
    {
        id: 2,
        name: "S. K. Ramanathan",
        role: "G Square Customer",
        quote: "Excellent location connectivity and 100% vaastu compliance. We have already commenced our villa construction. Highly appreciate the transparent guidance from the sales team.",
        rating: 5,
    },
    {
        id: 3,
        name: "Dr. Ananthi V.",
        role: "G Square Customer",
        quote: "Finding a secured gated community with 24x7 security, grand entrance arch, and landscaped parks within city limits was our priority. G Square delivered exactly as promised.",
        rating: 5,
    }
];

const getInitial = (name = '') => {
    const cleaned = name.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.|Prof\.)\s*/i, '').trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    const word = parts.find((p) => p.replace(/[^a-zA-Z]/g, '').length > 1) || parts[0] || name;
    return (word.replace(/[^a-zA-Z]/g, '')[0] || 'G').toUpperCase();
};

const Testimonials = ({ project }) => {
    const list = project?.testimonials?.length ? project.testimonials : defaultTestimonials;
    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent((c) => (c - 1 + list.length) % list.length);
    const next = () => setCurrent((c) => (c + 1) % list.length);

    return (
        <section className="section-padding bg-[#fff0f5] overflow-hidden">
            <div className="lux-container">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-14 animate-fade-up">
                    <div className="inline-flex items-center justify-center gap-3 mb-3">
                        <span className="w-8 h-[1px] bg-gold/60"></span>
                        <span className="text-gold uppercase tracking-[0.3em] text-[12px] sm:text-[13px] font-bold">
                            HAPPY CUSTOMERS
                        </span>
                        <span className="w-8 h-[1px] bg-gold/60"></span>
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-[1.15] text-luxury-black">
                        What Our <span className="text-gold italic">Customers Say</span>
                    </h2>
                </div>

                {/* 3-Column Testimonial Cards Grid (shows all 3 on desktop, active carousel on mobile) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto animate-fade-up animate-delay-1">
                    {list.map((item, idx) => (
                        <div
                            key={idx}
                            className={`bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-gray-100 border-t-[3px] border-t-[var(--t2-blue,#0284c7)] flex-col justify-between transition-shadow duration-300 hover:shadow-lg ${
                                idx === current ? 'flex' : 'hidden md:flex'
                            }`}
                        >
                            <div>
                                {/* Top Row: Stars & Quote Icon */}
                                <div className="flex items-center justify-between mb-5">
                                    <div className="flex items-center gap-1">
                                        {[...Array(item.rating || 5)].map((_, sIdx) => (
                                            <svg key={sIdx} className="w-4 h-4 text-[#f5b301] fill-[#f5b301]" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <svg className="w-7 h-7 text-gold/25 shrink-0" fill="currentColor" viewBox="0 0 32 32">
                                        <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
                                    </svg>
                                </div>

                                {/* Quote Body */}
                                <p className="text-[14px] sm:text-[15px] font-body text-gray-600 italic leading-relaxed mb-6">
                                    {item.quote || item.comment}
                                </p>
                            </div>

                            {/* Bottom Customer Attribution */}
                            <div className="pt-4 border-t border-gray-100 flex items-center gap-3.5 mt-auto">
                                <div className="w-11 h-11 rounded-full bg-[var(--t2-navy,#0C2340)] text-white flex items-center justify-center font-heading font-bold text-base shrink-0">
                                    {getInitial(item.name)}
                                </div>
                                <div className="min-w-0">
                                    <h4 className="text-base font-heading font-bold text-luxury-black leading-tight truncate">
                                        {item.name}
                                    </h4>
                                    <span className="text-[10px] uppercase font-bold tracking-wider text-gold block mt-0.5 truncate">
                                        {item.role || "G Square Customer"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile Navigation Controls */}
                <div className="flex md:hidden justify-center items-center gap-4 mt-8">
                    <button
                        onClick={prev}
                        aria-label="Previous testimonial"
                        className="w-10 h-10 rounded-full border border-gray-300 bg-white hover:border-gold hover:text-gold text-luxury-black flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <div className="flex gap-2">
                        {list.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                aria-label={`Show testimonial ${i + 1}`}
                                className={`h-2 rounded-full transition-all cursor-pointer ${
                                    current === i ? 'bg-[var(--t2-blue,#0284c7)] w-6' : 'bg-gray-300 w-2'
                                }`}
                            />
                        ))}
                    </div>
                    <button
                        onClick={next}
                        aria-label="Next testimonial"
                        className="w-10 h-10 rounded-full border border-gray-300 bg-white hover:border-gold hover:text-gold text-luxury-black flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
