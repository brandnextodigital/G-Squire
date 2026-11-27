import React from 'react';
import { Home, Tag, Phone, MessageCircle, Calendar } from 'lucide-react';

const GSquareFloatingBar = ({ project, onOpenModal }) => {
  const whatsappUrl = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(
    `Hi, I am interested in ${project.name} villa plots in ${project.city}. Please share price details and brochure.`
  )}`;

  return (
    <nav 
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 sm:hidden pb-safe select-none"
    >
      {/* 06 Center FAB Design - Sleek, Compact Luxury Navigation Bar */}
      <div className="relative bg-white/98 backdrop-blur-xl border-t border-slate-200/80 shadow-[0_-6px_25px_rgba(0,0,0,0.08)] px-2 pt-1 pb-1.5">
        <div className="grid grid-cols-5 items-end justify-items-center">
          
          {/* 1. Home */}
          <a
            href="#overview"
            className="flex flex-col items-center justify-center py-0.5 text-slate-700 hover:text-[#1b4b8a] active:scale-95 transition-all w-full"
          >
            <Home size={17} className="stroke-[1.9] text-slate-700" />
            <span className="text-[9px] font-medium text-slate-500 mt-0.5">Home</span>
          </a>

          {/* 2. Explore / Pricing */}
          <a
            href="#pricing"
            className="flex flex-col items-center justify-center py-0.5 text-slate-700 hover:text-[#1b4b8a] active:scale-95 transition-all w-full"
          >
            <Tag size={17} className="stroke-[1.9] text-slate-700" />
            <span className="text-[9px] font-medium text-slate-500 mt-0.5">Explore</span>
          </a>

          {/* 3. CENTER FAB: Elevated Circular Action Button with White Ring Cutout */}
          <div className="relative -top-3.5 flex flex-col items-center justify-center">
            <button
              onClick={() => onOpenModal('Book a Free Cab Visit (Center FAB)')}
              className="w-10.5 h-10.5 rounded-full bg-gradient-to-tr from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(45,102,175,0.38)] ring-4 ring-white transform hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Book Free Cab Visit"
              title="Book Free Cab Visit"
            >
              <Calendar size={18} className="stroke-[2.2]" />
            </button>
            <span className="text-[8.5px] font-bold text-[#1b4b8a] tracking-tight mt-0.5">
              Book
            </span>
          </div>

          {/* 4. Chat / WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center py-0.5 text-slate-700 hover:text-[#1b4b8a] active:scale-95 transition-all w-full"
          >
            <MessageCircle size={17} className="stroke-[1.9] text-slate-700" />
            <span className="text-[9px] font-medium text-slate-500 mt-0.5">Inbox</span>
          </a>

          {/* 5. Call */}
          <a
            href={`tel:${project.phone}`}
            className="flex flex-col items-center justify-center py-0.5 text-slate-700 hover:text-[#1b4b8a] active:scale-95 transition-all w-full"
          >
            <Phone size={17} className="stroke-[1.9] text-slate-700" />
            <span className="text-[9px] font-medium text-slate-500 mt-0.5">Call</span>
          </a>

        </div>
      </div>
    </nav>
  );
};

export default GSquareFloatingBar;
