import React from 'react';
import { Download, Calendar, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, Trees, Milestone, Building2, Layers, Search } from 'lucide-react';

const GSquareAbout = ({ project, onOpenModal }) => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAFCFF] relative overflow-hidden">

      {/* Official DTCP & RERA APPROVED Stamp - Increased size, 25% bleeding/hidden off right edge */}
      <div className="absolute top-8 sm:top-10 md:top-12 lg:top-14 -right-14 sm:-right-16 md:-right-18 lg:-right-20 w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 pointer-events-none select-none z-10 stamp-rubber">
        <img
          src="/approved.png"
          alt="DTCP & RERA Approved Stamp"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Botanical Foliage Background Texture - subtle watermark filling top & top-right white space */}
      <div className="absolute top-0 left-0 right-0 w-full h-[420px] sm:h-[520px] lg:h-[620px] pointer-events-none select-none z-0 overflow-hidden">
        <img
          src="/about-us-background.png"
          alt="Botanical Foliage Texture"
          className="w-full h-full object-cover object-top"
          style={{ opacity: 0.03 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAFCFF]/20 to-[#FAFCFF] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
              About {project.brandName} · {project.city}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-950 tracking-tight leading-[1.12]">
            Connecting with Nature, <span className="bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] bg-clip-text text-transparent">Luxury & Community</span>
          </h2>
        </div>

        {/* Reference Concept: Centerpiece with Concentric Orbital Rings & Flanking Feature Callouts */}
        <div className="relative min-h-0 lg:min-h-[640px] flex items-center justify-center py-4 lg:py-10">

          {/* Main Content Grid: Left Callouts | Center Focal Image | Right Callouts */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">

            {/* LEFT COLUMN: Clean Callout + Premium Floating Specs Card */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full min-h-0 lg:min-h-[440px] gap-4 sm:gap-6 lg:gap-0 py-1">

              {/* Feature 1: DTCP Approval - Moved higher up into the top-left curve */}
              <div className="space-y-1.5 max-w-sm mt-0 lg:-mt-18">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-950 tracking-tight">
                    100<span className="font-sans font-bold text-[#2d66af]">%</span> DTCP & RERA Approved
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed pl-3.5">
                  Complete legal clearance, individual patta, bank loan approvals with leading banks, and instant registration ready.
                </p>
              </div>

              {/* Point: Floating Luxury Specs Card with Interactive Peek & Hover Circle Badge */}
              <div className="relative group max-w-sm mt-12 sm:mt-12 lg:mt-6">
                
                {/* Interactive 'Explore Villa Plots' Circular Badge - Positioned on Top-Left per User Arrow, Raised Higher on Mobile */}
                <div 
                  onClick={() => onOpenModal('Explore Township Specifications & Units')}
                  className="absolute -top-11 -left-2 sm:-top-13 sm:-left-5 w-22 h-22 sm:w-28 sm:h-28 rounded-full bg-[#f0f6ff] border-2 border-[#2d66af] shadow-[0_8px_25px_rgba(45,102,175,0.22)] cursor-pointer transition-all duration-500 ease-out z-10 group-hover:z-30 group-hover:translate-y-4 group-hover:translate-x-2 sm:group-hover:translate-y-5 sm:group-hover:translate-x-3 group-hover:scale-105 group-hover:shadow-2xl select-none flex items-center justify-center"
                  title="Click to Explore Specifications"
                >
                  {/* Concentric Brand Blue Inner Ring */}
                  <div className="absolute inset-1 rounded-full border border-[#2d66af]/30 pointer-events-none" />

                  {/* Rotating Circular Text SVG - Site Colors (#1b4b8a) & Project Relevant Text */}
                  <svg 
                    viewBox="0 0 120 120" 
                    className="w-full h-full p-1 animate-[spin_16s_linear_infinite] group-hover:animate-[spin_8s_linear_infinite] transition-all"
                  >
                    <path
                      id="specsCirclePath"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      fill="none"
                    />
                    <text className="text-[9.5px] font-black uppercase tracking-[0.22em] fill-[#1b4b8a]">
                      <textPath href="#specsCirclePath" startOffset="50%" textAnchor="middle">
                        EXPLORE VILLA PLOTS · G SQUARE ·
                      </textPath>
                    </text>
                  </svg>

                  {/* Center Circle with Brand Gradient and Search Icon */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-[#1b4b8a] to-[#2d66af] shadow-md border border-white flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Search size={15} className="stroke-[2.5]" />
                  </div>
                </div>

                {/* Floating Specs Card (z-20) */}
                <div className="relative z-20 bg-white/95 backdrop-blur-xl p-5 sm:p-6 rounded-2xl shadow-[0_20px_50px_rgba(45,102,175,0.14)] border border-white/90 transition-all duration-300 group-hover:shadow-2xl">
                  <div className="grid grid-cols-3 divide-x divide-gray-100 gap-2">
                    {/* Metric 1 */}
                    <div className="pr-2.5 text-left">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Township</div>
                      <div className="text-base sm:text-lg font-black text-[#2d66af] mt-1 leading-none">{project.area}</div>
                      <div className="text-[10px] text-gray-500 font-medium mt-1">9.09 Acres</div>
                    </div>
                    {/* Metric 2 */}
                    <div className="px-2.5 text-left">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Inventory</div>
                      <div className="text-base sm:text-lg font-black text-gray-900 mt-1 leading-none">{project.units}</div>
                      <div className="text-[10px] text-gray-500 font-medium mt-1">Villa Plots</div>
                    </div>
                    {/* Metric 3 */}
                    <div className="pl-2.5 text-left">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Plot Price</div>
                      <div className="text-base sm:text-lg font-black text-emerald-700 mt-1 leading-none">{project.pricePerSqFt}</div>
                      <div className="text-[10px] text-gray-500 font-medium mt-1">Starting</div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* CENTER COLUMN: Circular Luxury Focal Showcase with Mathematically Concentric Rings */}
            <div className="lg:col-span-4 flex items-center justify-center py-6 sm:py-0">

              {/* Fixed Square Frame for Circle & Orbitals */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">

                {/* Mathematical SVG Concentric Orbital Rings centered exactly on the circle image */}
                <svg
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[640px] sm:h-[640px] lg:w-[760px] lg:h-[760px] pointer-events-none select-none -z-10"
                  viewBox="0 0 800 800"
                  fill="none"
                >
                  {/* Center is (400, 400). Photo has radius ~200. */}

                  {/* Ring 1 (Inner) - perfectly concentric with a uniform 35px gap around the photo */}
                  <circle
                    cx="400"
                    cy="400"
                    r="235"
                    stroke="#2d66af"
                    strokeOpacity="0.32"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                  />

                  {/* Ring 2 (Middle) */}
                  <circle
                    cx="400"
                    cy="400"
                    r="305"
                    stroke="#2d66af"
                    strokeOpacity="0.22"
                    strokeWidth="2"
                    strokeDasharray="8 10"
                  />

                  {/* Ring 3 (Outer) */}
                  <circle
                    cx="400"
                    cy="400"
                    r="375"
                    stroke="#2d66af"
                    strokeOpacity="0.14"
                    strokeWidth="1.5"
                    strokeDasharray="10 12"
                  />

                  {/* Orbital Milestone Floating Dots sitting EXACTLY on the rings */}
                  {/* Dot on Ring 1 at top: cx=400, cy = 400 - 235 = 165 */}
                  <circle cx="400" cy="165" r="7" fill="#2d66af" stroke="#ffffff" strokeWidth="3" />

                  {/* Dot on Ring 2 at top-right ~40 deg: x = 400 + 305*cos(40) = 633, y = 400 - 305*sin(40) = 204 */}
                  <circle cx="633" cy="204" r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2.5" />

                  {/* Dot on Ring 3 at bottom-left ~220 deg: x = 400 - 375*cos(40) = 113, y = 400 + 375*sin(40) = 641 */}
                  <circle cx="113" cy="641" r="6.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" />
                </svg>

                {/* Centerpiece Circular Image with Luxury Shadow & Border */}
                <div className="relative group w-full h-full rounded-full overflow-hidden shadow-[0_25px_60px_rgba(45,102,175,0.22)] border-4 sm:border-8 border-white ring-2 ring-[#2d66af]/25 bg-slate-900 transition-all duration-700 hover:scale-102">
                  {/* Real High-Res Luxury Villa Photo */}
                  <img
                    src={project.assets.aboutImage || project.assets.heroBanner}
                    alt={`${project.name} Luxury Community`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Subtle bottom gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Floating pill inside bottom of circle */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-white/80 text-center pointer-events-none whitespace-nowrap">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#2d66af]">
                      {project.name}
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* RIGHT COLUMN: 2 Clean Strategic Callouts, TNRERA Card & CTA */}
            <div className="lg:col-span-4 space-y-6 sm:space-y-7 lg:pl-4">

              {/* Feature 3: World-Class Infrastructure */}
              <div className="space-y-1.5 max-w-sm">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-950 tracking-tight">
                    World-Class Infrastructure
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed pl-3.5">
                  Wide internal blacktop roads, streetlights, underground electricity conduit, avenue trees, and 24x7 security surveillance.
                </p>
              </div>

              {/* Feature 4: Strategic Connectivity */}
              <div className="space-y-1.5 max-w-sm">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-950 tracking-tight">
                    Prime Road Connectivity
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed pl-3.5">
                  Located right on NH 383, 2 minutes from Sirumalai Junction and 5 minutes from Dindigul Railway Station & Central Bus Stand.
                </p>
              </div>

              {/* TNRERA Registration Card as requested - light blue match site color #2d66af */}
              <div className="bg-[#2d66af]/[0.05] border border-[#2d66af]/20 p-3 sm:p-3.5 rounded-2xl max-w-sm transition-all duration-300 hover:shadow-md hover:border-[#2d66af]/35 flex items-center gap-3.5">
                <div className="w-16 h-16 sm:w-18 sm:h-18 bg-white rounded-xl p-1 shadow-xs border border-[#2d66af]/15 shrink-0 flex items-center justify-center">
                  <img
                    src="/tnrera-qr.png"
                    alt="TNRERA Verification QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#2d66af]">
                    TNRERA REGISTERED PROJECT
                  </div>
                  <div className="text-xs sm:text-[13px] font-bold text-gray-900 tracking-tight mt-0.5">
                    TNRERA/2/BLG/0397/2026 dated 06.11.2026
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-gray-500 mt-0.5 flex items-center gap-1.5">
                    <span>CMDA Approved</span>
                    <span>|</span>
                    <a
                      href="https://www.rera.tn.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-[#2d66af] font-medium"
                    >
                      www.rera.tn.gov.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Floating Action Button Strip - Both in One Row on Mobile & Desktop */}
              <div className="pt-3 pl-0 sm:pl-3.5 grid grid-cols-2 gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={() => onOpenModal('Download Brochure (PDF)')}
                  className="w-full px-3 sm:px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-lg bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] btn-glow transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Download size={14} />
                  <span className="truncate">Get Brochure</span>
                </button>

                <button
                  onClick={() => onOpenModal('Book a Free Site Visit')}
                  className="w-full px-3 sm:px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-gray-800 border border-gray-200 hover:border-[#2d66af] hover:text-[#2d66af] bg-white shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Calendar size={14} className="text-[#2d66af]" />
                  <span className="truncate">Book Cab Visit</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default GSquareAbout;