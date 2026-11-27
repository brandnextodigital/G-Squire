import React from 'react';
import {
  Zap,
  ShieldCheck,
  Milestone,
  Sparkles,
  Cctv,
  HardHat,
  FileCheck,
  CheckCircle2
} from 'lucide-react';

const featureIconMap = [
  { icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  { icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  { icon: Milestone, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { icon: Sparkles, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  { icon: Cctv, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  { icon: HardHat, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
];

const GSquareFeatures = ({ project }) => {
  return (
    <section id="features" className="py-16 sm:py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
              Built for Generations · Infrastructure
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mt-1.5">
            Salient Features & Infrastructure
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Everything in place from day one, so you can start constructing your custom villa without any delay.
          </p>
        </div>

        {/* 6 Feature Cards Grid with Professional Category Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.salientFeatures.map((feat, index) => {
            const itemConfig = featureIconMap[index % featureIconMap.length];
            const IconComponent = itemConfig.icon;

            return (
              <div
                key={index}
                className="bg-white p-6 sm:p-7 rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 border ${itemConfig.bg} ${itemConfig.border} ${itemConfig.color}`}
                  >
                    <IconComponent size={24} />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                  <CheckCircle2 size={13} />
                  <span>100% Ready at Site</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default GSquareFeatures;
