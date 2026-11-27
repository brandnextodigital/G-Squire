import React from 'react';
import { MessageCircle } from 'lucide-react';

const GSquareFloatingWhatsApp = ({ project }) => {
  const whatsappUrl = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(
    `Hi, I am interested in ${project.name} villa plots in ${project.city}. Please share brochure and pricing details.`
  )}`;

  return (
    <div className="hidden sm:block fixed bottom-6 right-6 z-50 select-none">
      {/* Floating Button with Pulse Effect */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="relative group w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 bg-gradient-to-tr from-emerald-600 via-green-500 to-emerald-500 cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        {/* Radar Pulse Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-40 animate-ping pointer-events-none" />

        {/* WhatsApp Icon */}
        <MessageCircle size={28} className="relative z-10 transition-transform group-hover:rotate-12" />

        {/* Online Indicator Green Dot */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-white border-2 border-emerald-600 shadow-xs z-20" />
      </a>
    </div>
  );
};

export default GSquareFloatingWhatsApp;
