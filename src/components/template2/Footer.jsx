import React from 'react';

const Footer = ({ project }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#e8e8e8] text-[#333333] py-5 border-t border-gray-300">
      <div className="lux-container flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        
        {/* Powered by Nexto Digital */}
        <div className="flex items-center gap-2 justify-center md:justify-start">
          <p className="text-[13px] text-[#444]">Powered by</p>
          <a 
            href="https://nextodigital.in/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
            title="Nexto Digital"
          >
            <span className="text-[13px] text-[#444] font-medium">Nexto Digital</span>
            <img 
              src="/nexto-logo.png" 
              alt="Nexto Digital Logo" 
              className="h-4 w-auto object-contain" 
            />
          </a>
        </div>

        {/* Project RERA and Copyright */}
        <div className="text-[12px] sm:text-[13px] text-[#555] font-sans">
          <span>{project?.reraId ? `TNRERA: ${project.reraId} • ` : ''}</span>
          <span>Copyright © {currentYear} {project?.name || "G Square"}. All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
