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

  const projectLogo = project?.assets?.logo || '/projects/artistic-enclave/logo.webp';
  const phone = project?.phone || '+918939540008';
  const displayPhone = project?.displayPhone || '+91 89395 40008';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white py-2 shadow-sm' : 'bg-white/95 md:bg-white/90 backdrop-blur-md py-2.5 md:py-3.5 shadow-sm'}`}>
      <div className="lux-container !px-3 sm:!px-6 md:!px-12 flex justify-between items-center gap-2">
        {/* Project Logo */}
        <div className="flex items-center shrink-0 min-w-0">
          <img
            src={projectLogo}
            alt={project?.name || "Project Logo"}
            className={`transition-all duration-300 object-contain object-left shrink-0 max-w-[165px] sm:max-w-[220px] md:max-w-[260px] ${isScrolled ? 'h-10 sm:h-11 md:h-12' : 'h-12 sm:h-14 md:h-16'}`}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a 
            href={`tel:${phone}`} 
            className="btn-gold !flex items-center gap-1.5 sm:gap-2 !py-2.5 sm:!py-2.5 !px-3.5 sm:!px-5 shrink-0 rounded-md shadow-sm"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="text-[13px] sm:text-[14px] md:text-[15px] font-bold tracking-tight whitespace-nowrap">{displayPhone}</span>
          </a>

          {isScrolled && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="hidden lg:inline-flex btn-gold !items-center gap-2 !py-2.5 !px-5 shrink-0 rounded-md shadow-sm"
            >
              <span className="text-[13px] sm:text-[14px] md:text-[15px] font-bold tracking-tight whitespace-nowrap">Enquiry Now</span>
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
