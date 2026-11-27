import React, { useState } from 'react';
import { X, CheckCircle2, Download, ArrowRight, ShieldCheck, Phone } from 'lucide-react';
import { submitLead } from '../../utils/submitLead';

const GSquareModal = ({ isOpen, onClose, project, initialAction = 'Download Brochure', onSuccessLead }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    preferredPlotSize: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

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
        email: formData.email,
        project: project.name,
        interestedProject: project.name,
        formType: initialAction || 'Modal Enquiry Form',
        notes: `Action: ${initialAction}. Plot Preference: ${formData.preferredPlotSize || 'Not specified'}`
      });
      setSubmitting(false);
      setSubmitted(true);
      if (onSuccessLead) onSuccessLead(project.name);

      // Trigger brochure download automatically if user clicked brochure
      if (initialAction.toLowerCase().includes('brochure') && project.assets.brochure) {
        const link = document.createElement('a');
        link.href = project.assets.brochure;
        link.download = `${project.name} Brochure.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (err) {
      setSubmitting(false);
      setErrorMsg('Failed to submit. Please try again.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full relative border border-gray-100/80 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div>
          
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={36} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Enquiry Received!</h3>
                <p className="text-xs text-gray-600 mt-2">
                  Thank you for your interest in {project.name}. Our project advisor will contact you within 15 minutes.
                </p>
              </div>

              {project.assets.brochure && (
                <div className="pt-2">
                  <a
                    href={project.assets.brochure}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-md transition-all"
                    style={{ backgroundColor: project.theme.accent }}
                  >
                    <Download size={16} />
                    Download Official Brochure (PDF)
                  </a>
                </div>
              )}

              <button
                onClick={onClose}
                className="block mx-auto text-xs text-gray-500 hover:text-gray-800 underline mt-4 cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            <div>
              <div className="text-center mb-6">
                <span
                  className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2"
                  style={{ backgroundColor: `${project.theme.primary}12`, color: project.theme.primary }}
                >
                  {project.approval} · {project.city}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                  {initialAction}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Please provide your contact details to access instant pricing and layout plans for {project.name}.
                </p>
              </div>

              {errorMsg && (
                <div className="mb-4 p-2.5 rounded-lg bg-red-50 text-red-600 text-xs font-medium border border-red-200">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <div className="flex rounded-xl border border-gray-300 focus-within:border-amber-500 overflow-hidden">
                    <span className="inline-flex items-center px-3.5 bg-gray-50 text-gray-600 text-xs font-bold border-r border-gray-300">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      required
                      className="w-full px-4 py-3 text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-amber-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Interested Plot Size
                  </label>
                  <select
                    name="preferredPlotSize"
                    value={formData.preferredPlotSize}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-amber-500 outline-none bg-white"
                  >
                    <option value="">Any Available Size</option>
                    {project.pricingTable.map((t, i) => (
                      <option key={i} value={`${t.type} (${t.size})`}>
                        {t.type} - {t.size}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 transform hover:-translate-y-0.5"
                >
                  {submitting ? 'Submitting Details...' : (
                    <>
                      <span>Submit & Download Brochure</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 pt-1">
                  <ShieldCheck size={14} className="text-emerald-500" />
                  <span>100% Privacy Guaranteed. Instant Call Back from Project Advisor.</span>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default GSquareModal;
