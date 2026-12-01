import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneInputField from './PhoneInputField';
import { submitLead } from '../../utils/submitLead';
import SuccessModal from './SuccessModal';

const Hero = ({ project }) => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const heroBg = project?.assets?.heroBanner || '/projects/artistic-enclave/free/free_hero_villa.jpg';
  const heroMobileBg = project?.assets?.mobileBanner || '/projects/artistic-enclave/free/free_hero_mobile.jpg';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digits = (phone || '').replace(/\D/g, '');
    const isValidPhone = digits.startsWith('91') ? digits.length >= 12 : digits.length >= 10;

    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!isValidPhone) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    await submitLead({
      fullName: fullName.trim(),
      mobile: phone,
      project: project?.name || 'G Square Project',
      formType: 'Hero Enquiry Form'
    });

    setIsSubmitting(false);
    const slug = project?.slug || window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || 'artistic-enclave';
    navigate(`/${slug}/thank-you`);
  };

  return (
    <section id="home" className="relative flex flex-col justify-center min-h-[calc(100vh-72px)] lg:min-h-screen pt-[72px] lg:pt-[88px] pb-8 lg:pb-12 overflow-hidden bg-[#fff0f5] lg:bg-white">
      {/* Background Image - Desktop */}
      <div className="hidden lg:block lg:absolute lg:inset-0 lg:top-[84px] lg:h-[calc(100%-84px)] z-0">
        <img
          src={heroBg}
          alt={project?.name || "Project Hero"}
          className="w-full h-full object-cover object-center"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Banner Image - Mobile (Full Width View) */}
      <div className="lg:hidden w-full relative z-0 mt-0 overflow-hidden shadow-sm">
        <img
          src={heroMobileBg}
          alt={`${project?.name} Banner`}
          className="w-full h-auto block object-cover max-h-[300px]"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Hero Content & Form */}
      <div className="relative z-10 lux-container w-full py-4 lg:py-6 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Form Side - Positioned on right side to keep villa visual fully open */}
          <div className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9 w-full">
            <div className="bg-[var(--t2-brand-navy,#0C2340)] lg:bg-white p-5 lg:p-6 rounded-xl relative z-10 shadow-2xl border border-white/20 lg:border-gray-100 mx-auto max-w-md lg:max-w-none">
              <h3 className="text-xl lg:text-2xl font-heading !text-white lg:!text-[#0C2340] mb-1 text-center italic">Enquiry Now</h3>
              <p className="text-[11px] !text-white/80 lg:!text-gray-500 text-center mb-4 font-sans">
                Get price sheet & complimentary site visit
              </p>
              <form className="space-y-3" onSubmit={handleSubmit}>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white lg:!text-gray-700 mb-1.5 block font-bold">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="Your Name"
                    className="w-full bg-white/10 lg:bg-gray-50 border border-white/20 lg:border-gray-300 px-3.5 py-2 text-white lg:!text-[#222222] placeholder:text-white/60 lg:placeholder:text-gray-400 text-sm focus:outline-none focus:border-gold transition-colors rounded-sm"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white lg:!text-gray-700 mb-1.5 block font-bold">Phone Number *</label>
                  <div className="lg:hidden">
                    <PhoneInputField theme="dark" value={phone} onChange={setPhone} required={true} placeholder="Phone Number" />
                  </div>
                  <div className="hidden lg:block">
                    <PhoneInputField theme="light" value={phone} onChange={setPhone} required={true} placeholder="Phone Number" />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full !bg-white hover:!bg-gray-100 lg:!bg-[var(--t2-blue,#0284c7)] lg:hover:!bg-[var(--t2-navy,#0C2340)] !text-[var(--t2-brand-navy,#0C2340)] lg:!text-white font-bold uppercase tracking-widest py-3.5 text-xs rounded-md shadow-lg transition-all duration-300 mt-3 cursor-pointer flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <svg className="w-4 h-4 text-current shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span className="text-current font-bold tracking-wider">
                    {isSubmitting ? 'Submitting...' : 'Submit Now'}
                  </span>
                </button>
                {formError && (
                  <p className="text-[11px] font-semibold text-amber-300 lg:!text-red-600 text-center mt-1.5 font-sans">
                    {formError}
                  </p>
                )}
                <p className="text-[10px] !text-white lg:!text-gray-500 opacity-90 font-medium text-center mt-2.5 leading-tight font-sans">
                  Your information is secure. We will only contact you regarding your inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        message="Thank you! We will get in touch with you shortly."
      />
    </section>
  );
};

export default Hero;
