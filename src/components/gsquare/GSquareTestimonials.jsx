import React from 'react';
import { Star, Quote, CheckCircle2, ShieldCheck } from 'lucide-react';

const GSquareTestimonials = ({ project }) => {
  const list = project.testimonials || [];
  if (list.length === 0) return null;

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden">
      
      {/* Decorative ambient background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] opacity-15 pointer-events-none"
        style={{ backgroundColor: project.theme.accent }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-1.5 h-4 rounded-full bg-white shadow-xs" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/90">
              Verified Customer Reviews · {project.brandName}
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            What Our <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-white bg-clip-text text-transparent">Plot Owners Say</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-2">
            Real experiences from families and investors who registered their dream villa plots at {project.name}.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {list.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-md rounded-3xl p-7 border border-white/10 hover:border-amber-400/50 shadow-xl transition-all duration-500 flex flex-col justify-between group hover:-translate-y-2 relative"
            >
              <div>
                {/* 5 Gold Stars & Quote Mark */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-amber-400">
                    <Quote size={18} />
                  </div>
                </div>

                {/* Review Quote */}
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-light italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-3.5">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm text-white shadow-md uppercase tracking-wider shrink-0 bg-gradient-to-tr from-blue-600 to-indigo-700"
                >
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                    <span>{item.name}</span>
                    <CheckCircle2 size={14} className="text-emerald-400" />
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium mt-0.5">
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GSquareTestimonials;
