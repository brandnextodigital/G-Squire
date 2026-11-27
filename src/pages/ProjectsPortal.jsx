import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { MapPin, ArrowRight, Download, Phone, Sparkles } from 'lucide-react';

const ProjectsPortal = () => {
  const [selectedCity, setSelectedCity] = useState('All');

  const projectList = Object.values(projectsData);
  const cities = ['All', ...new Set(projectList.map(p => p.city))];

  const filteredProjects = selectedCity === 'All'
    ? projectList
    : projectList.filter(p => p.city === selectedCity);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-blue-950">
              G SQUARE
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200">
              Official Project Directory
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+918939540008"
              className="flex items-center gap-2 text-xs font-bold text-gray-800 hover:text-amber-600 transition-colors"
            >
              <Phone size={14} className="text-amber-500" />
              <span>+91 89395 40008</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-400 text-gray-950 mb-3">
            <Sparkles size={13} />
            South India's Largest & Most Trusted Plot Promoter
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Explore G Square Premium Villa Plots
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Choose from prime DTCP and RERA approved villa plot townships across Tamil Nadu with 100% legal clearance and world-class amenities.
          </p>

          {/* City Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCity === city
                    ? 'bg-amber-400 text-gray-950 shadow-md scale-105'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20 border border-white/15'
                }`}
              >
                {city === 'All' ? 'All Locations' : city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex-1">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Active Project Landing Pages ({filteredProjects.length})
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Select any project to visit its dedicated landing page.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-200/80 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* Image Banner */}
                <div className="relative aspect-16/10 overflow-hidden bg-gray-100">
                  <img
                    src={proj.assets.heroBanner}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-xs">
                      {proj.city}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-600 text-white shadow-xs">
                      {proj.status}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-white/95 text-gray-900 text-xs font-black shadow-md">
                    {proj.startingPrice.replace('Onwards*', '')}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 mb-1">
                    <MapPin size={14} className="text-amber-500 shrink-0" />
                    <span className="truncate">{proj.location}</span>
                  </div>

                  <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {proj.name}
                  </h3>

                  <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                    {proj.heroDesc}
                  </p>

                  {/* Quick Specs */}
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-100 text-center">
                    <div className="bg-gray-50 p-2 rounded-xl">
                      <div className="text-[10px] text-gray-400 uppercase font-semibold">Area</div>
                      <div className="text-xs font-bold text-gray-800">{proj.area}</div>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-xl">
                      <div className="text-[10px] text-gray-400 uppercase font-semibold">Units</div>
                      <div className="text-xs font-bold text-gray-800">{proj.units.split(' ')[0]} Plots</div>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-xl">
                      <div className="text-[10px] text-gray-400 uppercase font-semibold">Rate</div>
                      <div className="text-xs font-bold text-emerald-700">{proj.pricePerSqFt.split(' ')[0] || 'Prime'}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-6 pt-0">
                <Link
                  to={`/${proj.slug}`}
                  className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer"
                  style={{ backgroundColor: proj.theme.primary }}
                >
                  <span>Visit Landing Page</span>
                  <ArrowRight size={15} />
                </Link>

                <div className="mt-2 text-center">
                  <a
                    href={proj.assets.brochure}
                    download
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-gray-900 transition-colors py-1"
                  >
                    <Download size={12} />
                    <span>Download Brochure (PDF)</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4">
          © {new Date().getFullYear()} G Square Real Estate Projects. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
};

export default ProjectsPortal;
