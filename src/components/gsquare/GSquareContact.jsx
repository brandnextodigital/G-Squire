import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { submitLead } from '../../utils/submitLead';

const GSquareContact = ({ project, onSuccessLead }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    visitDate: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMsg) setErrorMsg('');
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
        project: project.name,
        interestedProject: project.name,
        formType: 'Site Visit Booking Form',
        notes: `Preferred Visit Date: ${formData.visitDate || 'Flexible / Today'}`
      });
      setSubmitting(false);
      setSubmitted(true);
      if (onSuccessLead) onSuccessLead(project.name);
    } catch (err) {
      setSubmitting(false);
      setErrorMsg('Could not book site visit. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white text-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Clean, uncluttered invitation */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  Complimentary Cab Visit · {project.city}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-950 leading-tight">
                Book a Free <span className="bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] bg-clip-text text-transparent">Site Visit Today</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Experience {project.name} in person. We provide complimentary round-trip AC cab pick-up & drop from your home anywhere in {project.city}.
              </p>
            </div>

            {/* 3 Crisp Trust Highlights */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2d66af] flex items-center justify-center shrink-0 border border-blue-100">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                  Free door-step AC cab pick-up & drop
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2d66af] flex items-center justify-center shrink-0 border border-blue-100">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                  Guided tour with senior property advisor
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2d66af] flex items-center justify-center shrink-0 border border-blue-100">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                  100% free of charge & zero purchase obligation
                </span>
              </div>
            </div>

            {/* Clean Direct Helplines - Modern High-End Button Styles for Desktop & Mobile */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full sm:w-auto">
              <a
                href={`tel:${project.phone}`}
                className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3574c4] hover:from-[#163f73] hover:to-[#225492] text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer font-bold text-xs uppercase tracking-wider"
              >
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Phone size={12} className="text-white" />
                </div>
                <span>{project.displayPhone}</span>
              </a>

              <a
                href={`https://wa.me/${project.whatsapp}?text=${encodeURIComponent(
                  `Hi, I want to book a free site visit for ${project.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer font-bold text-xs uppercase tracking-wider"
              >
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle size={13} className="text-white" />
                </div>
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>

          {/* Right Column: Streamlined Site Visit Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-gray-50/80 rounded-3xl p-6 sm:p-8 text-gray-900 border border-gray-200/90 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-black text-gray-950 mb-1 tracking-tight">
                Schedule Your Free Cab Visit
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Enter your details to confirm your complimentary site visit.
              </p>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Site Visit Scheduled!</h4>
                    <p className="text-xs text-gray-600 mt-1 max-w-md mx-auto">
                      Thank you, {formData.fullName}. Our team has received your request and will call you shortly to confirm your convenient pick-up time.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold border border-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-sm focus:border-[#2d66af] focus:ring-2 focus:ring-[#2d66af]/20 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Phone Number *
                      </label>
                      <div className="flex rounded-xl border border-gray-300 bg-white focus-within:border-[#2d66af] focus-within:ring-2 focus-within:ring-[#2d66af]/20 overflow-hidden transition-all">
                        <span className="inline-flex items-center px-3.5 bg-gray-100 text-gray-600 text-xs font-bold border-r border-gray-300">
                          +91
                        </span>
                        <input
                          type="tel"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          placeholder="10-digit mobile"
                          maxLength={10}
                          required
                          className="w-full px-4 py-3 text-sm outline-none bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Preferred Date (Optional)
                    </label>
                    <input
                      type="date"
                      name="visitDate"
                      value={formData.visitDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-sm focus:border-[#2d66af] focus:ring-2 focus:ring-[#2d66af]/20 outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 sm:py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] transform hover:scale-101 active:scale-99"
                  >
                    {submitting ? 'Scheduling Your Visit...' : (
                      <>
                        <span>Confirm Free Cab Visit</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 pt-1">
                    <ShieldCheck size={13} className="text-emerald-600" />
                    <span>Free round-trip AC cab pick & drop · No hidden charges</span>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GSquareContact;
