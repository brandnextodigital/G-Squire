import React, { useState, useEffect } from 'react';
import EnquiryModal from './EnquiryModal';

const Navbar = ({ project }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const gsquareLogo = '/GQuretransporetnLogo.png';
  const projectLogo = project?.assets?.logo || '/projects/artistic-enclave/logo.webp';
  const phone = project?.phone || '+918939540008';
  const displayPhone = project?.displayPhone || '+91 89395 40008';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white py-2 shadow-sm' : 'bg-white/95 md:bg-white/90 backdrop-blur-md py-2.5 md:py-3.5 shadow-sm'}`}>
      <div className="lux-container !px-3 sm:!px-6 md:!px-12 flex justify-between items-center gap-2">
        {/* Logos: Builder Logo + Project Logo */}
        <div className="flex items-center gap-2 sm:gap-3.5 md:gap-4 shrink-0">
          <img
            src={gsquareLogo}
            alt="G Square Housing"
            className={`transition-all duration-300 object-contain shrink-0 ${isScrolled ? 'h-9 sm:h-10 md:h-12' : 'h-10 sm:h-12 md:h-14'}`}
          />
          <div className={`w-[1px] bg-gray-300 shrink-0 ${isScrolled ? 'h-7 sm:h-8 md:h-9' : 'h-8 sm:h-9 md:h-10'}`}></div>
          <img
            src={projectLogo}
            alt={project?.name || "Project Logo"}
            className={`transition-all duration-300 object-contain shrink-0 ${isScrolled ? 'h-7 sm:h-8 md:h-10' : 'h-8 sm:h-9 md:h-11'}`}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a 
            href={`tel:${phone}`} 
            className="btn-gold !flex items-center gap-1 sm:gap-1.5 !py-1.5 sm:!py-2 !px-2.5 sm:!px-4 shrink-0 rounded-md shadow-sm"
          >
            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="text-[11px] sm:text-[13px] md:text-[14px] font-bold tracking-tight whitespace-nowrap">{displayPhone}</span>
          </a>

          {isScrolled && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="hidden lg:inline-flex btn-gold !py-2 !px-5 !text-[13px] font-bold tracking-wider whitespace-nowrap"
            >
              Enquiry Now
            </button>
          )}
        </div>
      </div>
      <EnquiryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        projectTitle={project?.name}
      />
    </nav>
  );
};

export default Navbar;
