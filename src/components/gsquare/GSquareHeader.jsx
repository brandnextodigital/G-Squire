import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, ShieldCheck, ArrowRight, ChevronRight, Home, Tag, Sparkles, MapPin, Layers, Compass } from 'lucide-react';

const GSquareHeader = ({ project, onOpenModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Essential high-priority navigation links only
  const navLinks = [
    { label: 'Pricing', href: '#pricing' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Location', href: '#location' },
  ];

  // Comprehensive drawer menu items with luxury details
  const drawerLinks = [
    { label: 'Overview', href: '#overview', icon: Home, subtitle: 'Township Showcase' },
    { label: 'About Project', href: '#about', icon: Compass, subtitle: 'DTCP & RERA Clear Title' },
    { label: 'Plot Pricing', href: '#pricing', icon: Tag, subtitle: 'Sizes & Price Sheet' },
    { label: '50+ Amenities', href: '#amenities', icon: Sparkles, subtitle: 'World-Class Infrastructure' },
    { label: 'Walkthrough', href: '#walkthrough', icon: Layers, subtitle: 'Drone Tour & Master Plan' },
    { label: 'Location Highlights', href: '#location', icon: MapPin, subtitle: 'NH 383 Connectivity' },
  ];

  return (
    <>
      {/* Point 2: Smooth transition from floating pill to full width on scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled ? 'px-0 py-0' : 'px-3 sm:px-8 py-3'
        }`}
      >
        <div
          className={`transition-all duration-500 ease-in-out flex items-center justify-between ${
            isScrolled
              ? 'w-full max-w-none rounded-none px-6 sm:px-10 lg:px-16 py-3.5 bg-white/95 backdrop-blur-2xl shadow-md border-b border-gray-200/80'
              : 'max-w-7xl mx-auto rounded-2xl px-5 sm:px-7 py-2.5 bg-white/90 backdrop-blur-xl shadow-lg border border-white/60'
          }`}
        >
          {/* Point 4: Official Project Logo */}
          <a href="#overview" className="flex items-center gap-3 group shrink-0">
            <img
              src={project.assets.logo || "/projects/gsquare_logo.png"}
              alt={project.name}
              className="h-9 sm:h-11 w-auto max-w-[180px] sm:max-w-[220px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation - Clean, Only Key Menu Items */}
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-['Plus_Jakarta_Sans',sans-serif] tracking-[0.16em] text-[12px] font-extrabold uppercase text-slate-800 hover:text-[#1b4b8a] transition-all py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#1b4b8a] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Area with Glowing CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${project.phone}`}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl border border-gray-200 text-gray-800 hover:border-[#2d66af] hover:text-[#2d66af] transition-all shadow-xs bg-white/80"
            >
              <div className="w-5 h-5 rounded-full bg-[#2d66af]/10 flex items-center justify-center text-[#2d66af]">
                <Phone size={11} />
              </div>
              <span>{project.displayPhone}</span>
            </a>

            {/* Point 3: Book Site Visit glowing button (#2d66af) */}
            <button
              onClick={() => onOpenModal('Book a Free Site Visit')}
              className="relative px-5 py-2.5 text-xs font-black text-white rounded-xl uppercase tracking-wider cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] btn-glow transition-all"
            >
              <span>Book Site Visit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${project.phone}`}
              className="w-8 h-8 rounded-lg bg-[#2d66af] text-white flex items-center justify-center shadow-xs"
            >
              <Phone size={14} />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Luxury Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Frosted Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Drawer Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white/98 backdrop-blur-2xl shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-l border-slate-200/90 z-10 transition-transform duration-300">
            <div>
              {/* Drawer Header with Logo & Close Button */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <img
                  src={project.assets.logo || "/projects/gsquare_logo.png"}
                  alt={project.name}
                  className="h-8 w-auto max-w-[150px] object-contain"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close Navigation"
                >
                  <X size={18} />
                </button>
              </div>

              {/* RERA Badge Subtitle */}
              <div className="mt-3 py-1.5 px-3 rounded-xl bg-blue-50/80 border border-blue-100 flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#2d66af] shrink-0" />
                <span className="text-[11px] font-bold text-slate-700">DTCP & RERA Approved</span>
              </div>

              {/* Navigation Items with Icons & Subtitles */}
              <nav className="mt-5 space-y-1">
                {drawerLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group flex items-center justify-between p-2.5 rounded-xl text-slate-800 hover:bg-slate-50 hover:text-[#1b4b8a] transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-[#1b4b8a]/10 flex items-center justify-center text-slate-600 group-hover:text-[#1b4b8a] transition-colors">
                          <Icon size={16} />
                        </div>
                        <div>
                          <div className="font-['Plus_Jakarta_Sans',sans-serif] tracking-wider text-xs font-black uppercase text-slate-900 group-hover:text-[#1b4b8a]">
                            {item.label}
                          </div>
                          <div className="text-[10px] text-slate-400 font-medium">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ChevronRight size={15} className="text-slate-300 group-hover:text-[#1b4b8a] group-hover:translate-x-0.5 transition-all" />
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Quick Actions at Drawer Bottom */}
            <div className="pt-5 border-t border-gray-100 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${project.phone}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                >
                  <Phone size={13} className="text-[#1b4b8a]" />
                  <span>Call Us</span>
                </a>
                <a
                  href={`https://wa.me/${project.whatsapp}?text=${encodeURIComponent(
                    `Hi, I have an enquiry regarding ${project.name}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('Book a Free Site Visit (Drawer)');
                }}
                className="w-full py-3 text-xs font-black text-white rounded-xl uppercase tracking-wider text-center shadow-md bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3574c4] hover:from-[#163f73] hover:to-[#225492] btn-glow transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Free Cab Visit</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GSquareHeader;
