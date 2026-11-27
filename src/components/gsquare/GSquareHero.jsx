import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Download,
  Car,
  User,
  Phone,
  Mail,
  Sparkles,
  Lock,
  Clock,
  Layers
} from 'lucide-react';
import { submitLead } from '../../utils/submitLead';

const GSquareHero = ({ project, onOpenModal, onSuccessLead }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    plotType: 'Standard Villa Plot'
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSelectPlot = (type) => {
    setFormData(prev => ({ ...prev, plotType: type }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    const cleanPhone = formData.mobile.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }

    setSubmitting(true);
    try {
      await submitLead({
        fullName: formData.fullName,
        mobile: formData.mobile,
        email: formData.email,
        project: project.name,
        interestedProject: project.name,
        formType: 'Hero VIP Enquiry Form',
        notes: `Selected Plot Type: ${formData.plotType}`
      });
      setSubmitting(false);
      setSubmitted(true);
      if (onSuccessLead) onSuccessLead(project.name);
    } catch (err) {
      setSubmitting(false);
      setErrorMsg('Failed to submit enquiry. Please try again.');
    }
  };

  return (
    <section id="overview" className="relative min-h-0 lg:min-h-[96vh] flex flex-col lg:flex-row items-center pt-16 sm:pt-20 lg:pt-40 pb-10 lg:pb-24 overflow-hidden bg-slate-50 lg:bg-transparent">
      
      {/* 1. Desktop Background: Full-Bleed High-Res Real Estate Hero Image (Desktop Only) */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <img
          src={project.assets.heroBanner}
          alt={`${project.name} Luxury Villa Plots`}
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle gradients for navbar contrast and bottom seam */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />
      </div>

      {/* 2. Mobile Banner Image: First in Mobile View per User Request */}
      <div className="block lg:hidden w-full relative z-0">
        <img
          src="/projects/mobileBanner.png"
          alt={`${project.name} Mobile Banner`}
          className="w-full h-auto object-cover block shadow-xs"
        />
      </div>

      {/* 3. Main Content Container: Attached directly below mobileBanner on Mobile, Floats Right on Desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full flex justify-center lg:justify-end -mt-6 sm:-mt-8 lg:mt-0">
        
        {/* Ultra-Modern & Premium Seamless Lead Card with Light Outer Border & Blue Inner Border */}
        <div className="w-full max-w-md sm:max-w-[430px] p-2 rounded-[32px] bg-white/70 backdrop-blur-2xl border border-white/95 shadow-[0_25px_65px_rgba(0,0,0,0.28)] relative transition-all duration-300">
          <div className="w-full bg-white/95 rounded-[24px] p-6 sm:p-7 border-2 border-[#2d66af]/80 ring-1 ring-[#2d66af]/25 shadow-xs relative">
          
          {/* Form Header */}
          <div className="mb-5 text-left">
            <h2 className="text-3xl sm:text-4xl font-normal text-gray-900 tracking-tight leading-tight">
              Enquire <span className="bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] bg-clip-text text-transparent font-bold">Now</span>
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Get instant price sheet & book a complimentary cab site visit.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 size={36} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Enquiry Received!</h3>
                <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Our Senior Property Advisor for {project.name} will call you shortly to coordinate your visit.
                </p>
              </div>
              <a
                href={project.assets.brochure}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white shadow-lg bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 transition-all uppercase tracking-wider"
              >
                <Download size={14} />
                <span>Download Brochure (PDF)</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-red-50 text-red-600 text-xs font-semibold border border-red-200">
                  {errorMsg}
                </div>
              )}

              {/* Modern Input 1: Full Name with Embedded Icon */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">
                  Full Name *
                </label>
                <div className="relative flex items-center rounded-xl bg-slate-50/80 hover:bg-slate-50 focus-within:bg-white border border-slate-200/90 focus-within:border-[#2d66af] focus-within:ring-3 focus-within:ring-[#2d66af]/15 transition-all overflow-hidden">
                  <div className="pl-3.5 pr-2 text-gray-400">
                    <User size={16} />
                  </div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full py-3 pr-4 text-sm text-gray-900 outline-none bg-transparent font-medium"
                  />
                </div>
              </div>

              {/* Modern Input 2: Mobile Number with Flag/Prefix */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">
                  Phone Number *
                </label>
                <div className="flex items-center rounded-xl bg-slate-50/80 hover:bg-slate-50 focus-within:bg-white border border-slate-200/90 focus-within:border-[#2d66af] focus-within:ring-3 focus-within:ring-[#2d66af]/15 transition-all overflow-hidden">
                  <span className="inline-flex items-center gap-1 pl-3.5 pr-2.5 py-3 text-xs font-bold text-gray-700 border-r border-gray-200 shrink-0">
                    <Phone size={14} className="text-gray-400" />
                    <span>+91</span>
                  </span>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    required
                    className="w-full py-3 px-3.5 text-sm text-gray-900 outline-none bg-transparent font-medium"
                  />
                </div>
              </div>

              {/* Modern Input 3: Email Address (Optional) */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">
                  Email Address (Optional)
                </label>
                <div className="relative flex items-center rounded-xl bg-slate-50/80 hover:bg-slate-50 focus-within:bg-white border border-slate-200/90 focus-within:border-[#2d66af] focus-within:ring-3 focus-within:ring-[#2d66af]/15 transition-all overflow-hidden">
                  <div className="pl-3.5 pr-2 text-gray-400">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full py-3 pr-4 text-sm text-gray-900 outline-none bg-transparent font-medium"
                  />
                </div>
              </div>

              {/* Interactive Plot Size Selection Pills */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                  Interested Plot Configuration
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { label: 'Compact', size: '600+ Sq.ft.' },
                    { label: 'Standard', size: '1,200 Sq.ft.' },
                    { label: 'Grand', size: '1,800+ Sq.ft.' }
                  ].map((p, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => handleSelectPlot(`${p.label} (${p.size})`)}
                      className={`py-2 px-1 text-center rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                        formData.plotType.includes(p.label)
                          ? 'bg-[#2d66af]/10 border-[#2d66af] text-[#2d66af] shadow-xs ring-1 ring-[#2d66af]/30'
                          : 'bg-slate-50/70 border-slate-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <div>{p.label}</div>
                      <div className="text-[9px] font-normal text-gray-500">{p.size}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Ultra-Luxury CTA Submit Button with Glow (#2d66af) */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl font-black text-xs uppercase tracking-wider text-white shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-3 bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] btn-glow transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {submitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  <>
                    <span>Book Free Site Visit & Price</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          </div>
        </div>

      </div>
    </section>
  );
};

export default GSquareHero;
