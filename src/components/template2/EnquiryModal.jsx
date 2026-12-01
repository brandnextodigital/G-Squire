import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PhoneInputField from './PhoneInputField';
import { submitLead } from '../../utils/submitLead';
import SuccessModal from './SuccessModal';

const EnquiryModal = ({ isOpen, onClose, projectTitle = "Project Enquiry", initialAction = "Enquire Now" }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [formError, setFormError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    if (!isOpen && !showSuccess) return null;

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
            project: projectTitle,
            formType: initialAction
        });

        setIsSubmitting(false);
        onClose();
        const currentSlug = location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || 'artistic-enclave';
        navigate(`/${currentSlug}/thank-you`);
    };

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-modal-overlay">
                    <div className="bg-white max-w-md w-full mx-4 rounded-xl shadow-2xl relative animate-modal-content">
                        {/* Close Button */}
                        <button 
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-luxury-black transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        
                        <div className="p-8">
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-heading text-luxury-black mb-1 italic">{initialAction}</h3>
                                <p className="text-xs text-gray-500 font-sans tracking-wide">{projectTitle}</p>
                            </div>
                            
                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div>
                                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 block font-bold">Full Name *</label>
                                    <input 
                                        type="text" 
                                        name="fullName"
                                        autoComplete="name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required 
                                        placeholder="Your Name" 
                                        className="w-full bg-gray-50 border border-gray-200 px-4 py-2 !text-[#222222] placeholder:text-gray-400 text-sm focus:outline-none focus:border-gold transition-colors" 
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 block font-bold">Phone Number *</label>
                                    <PhoneInputField theme="light" value={phone} onChange={setPhone} required={true} placeholder="Phone Number" />
                                </div>
                                
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className={`w-full btn-gold !py-3 shadow-xl mt-4 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit Now'}
                                </button>
                                {formError && (
                                    <p className="text-[11px] font-semibold text-red-600 text-center mt-1.5 font-sans">
                                        {formError}
                                    </p>
                                )}
                                
                                <p className="text-[10px] text-gray-500 text-center mt-3 font-sans">
                                    Your information is completely safe with us. No spam guarantee.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            <SuccessModal 
                isOpen={showSuccess} 
                onClose={() => setShowSuccess(false)}
                message="Thank you! We will get in touch with you shortly."
            />
        </>
    );
};

export default EnquiryModal;
