import React from 'react';

const PARTNER_LOGOS = [
  {
    src: '/projects/partners/Logos_JSW.jpg',
    alt: 'Home Building Platform Partner - JSW One Homes'
  },
  {
    src: '/projects/partners/Logos_Loan.jpg',
    alt: 'Up to 90% Bank Loan Availability'
  },
  {
    src: '/projects/partners/Logos_Yubi.jpg',
    alt: 'Powered By Yubi'
  }
];

const PartnerBadges = () => {
  return (
    <section className="py-10 sm:py-12 bg-[var(--color-luxury-tint,#f8fafc)] border-y border-gray-200/70">
      <div className="lux-container">
        <div className="text-center mb-6 sm:mb-8">
          <span className="text-gold uppercase tracking-[0.28em] text-[11px] sm:text-xs font-bold block">
            TRUSTED PARTNERS &amp; FINANCING
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto items-center">
          {PARTNER_LOGOS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-gray-200/80 shadow-xs px-6 py-4 flex items-center justify-center h-24 sm:h-28 hover:shadow-md transition-shadow duration-300"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="max-h-16 sm:max-h-20 w-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerBadges;
