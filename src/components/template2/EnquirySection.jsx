import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneInputField from './PhoneInputField';
import { submitLead } from '../../utils/submitLead';
import SuccessModal from './SuccessModal';

const EnquirySection = ({ project }) => {
    const navigate = useNavigate();
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [formError, setFormError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const sectionRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const rect = sectionRef.current.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                const distance = windowHeight - rect.top;
                const totalDistance = windowHeight + rect.height;
                const progress = Math.max(0, Math.min(1, distance / totalDistance));
                setScrollProgress(progress);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const innerMoveX_Back = -30 + scrollProgress * 60;
    const innerMoveY_Back = -20 + scrollProgress * 40;
    const innerMoveX_Front = 40 - scrollProgress * 80;
    const innerMoveY_Front = 30 - scrollProgress * 60;
    const zoomImg = 1.1 + scrollProgress * 0.15;

    const img1 = project?.assets?.enquiryImage || project?.assets?.aboutImage || project?.assets?.gallery?.[0]?.src || '/projects/artistic-enclave/site_1_web.jpg';
    const img2 = project?.assets?.enquiryImageSecondary || project?.assets?.gallery?.[1]?.src || '/projects/artistic-enclave/site_2_web.jpg';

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
            formType: 'Footer Enquiry Section'
        });

        setIsSubmitting(false);
        const slug = project?.slug || window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || 'artistic-enclave';
        navigate(`/${slug}/thank-you`);
    };

    return (
        <section ref={sectionRef} className="section-padding bg-white overflow-hidden py-24">
            <div className="lux-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    
                    {/* Left Images Column (Matched About Us Style & Parallax) */}
                    <div className="relative hidden lg:block order-2 lg:order-1 w-full flex-1">
                        <div className="relative w-full max-w-[420px] h-[480px] mx-auto lg:max-w-[450px] lg:h-[520px]">
                            {/* Decorative Gold Frame */}
                            <div className="absolute top-[10%] right-[5%] w-[50%] h-[45%] lg:top-[12%] lg:right-[15px] lg:w-[250px] lg:h-[320px] border-[3px] border-gold lg:border-[4px] z-0 opacity-80"></div>
                            
                            {/* Back Image */}
                            <div className="absolute top-0 left-0 w-[70%] h-[70%] lg:w-[320px] lg:h-[420px] overflow-hidden shadow-xl z-10 animate-fade-up">
                                <img 
                                    src={img2} 
                                    alt="Township Entrance" 
                                    className="w-full h-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.15] transition-transform duration-500 ease-out will-change-transform"
                                    style={{ 
                                        transform: `scale(${zoomImg + 0.1}) translate(${innerMoveX_Back}px, ${innerMoveY_Back}px)` 
                                    }}
                                />
                            </div>
                            
                            {/* Front Image */}
                            <div className="absolute bottom-0 right-[5%] w-[70%] h-[70%] lg:-bottom-[20px] lg:-right-[20px] lg:w-[320px] lg:h-[420px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-20 animate-fade-up animate-delay-1">
                                <img 
                                    src={img1} 
                                    alt="Villa Living" 
                                    className="w-full h-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.15] transition-transform duration-500 ease-out will-change-transform"
                                    style={{ 
                                        transform: `scale(${zoomImg + 0.15}) translate(${innerMoveX_Front}px, ${innerMoveY_Front}px)` 
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Form Column */}
                    <div className="order-1 lg:order-2 animate-fade-up">
                        <span className="font-condensed text-gold uppercase tracking-[0.3em] text-[13px] mb-3 block">
                            GET IN TOUCH
                        </span>
                        
                        <h2 className="text-3xl md:text-5xl font-heading mb-4 leading-tight text-luxury-black">
                            Schedule Your <br /><span className="text-gold italic">Free Cab Site Visit</span>
                        </h2>
                        
                        <p className="font-body text-[15px] text-luxury-text leading-[1.7] mb-8">
                            Experience the magnificent development first-hand. Fill out the form below to book a complimentary chauffeured cab visit and receive the complete price sheet.
                        </p>

                        <form className="space-y-4 max-w-md" onSubmit={handleSubmit}>
                            <div>
                                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 block font-bold">Full Name *</label>
                                <input 
                                    type="text" 
                                    name="fullName"
                                    autoComplete="name"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required 
                                    placeholder="Your Full Name" 
                                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 !text-[#222222] placeholder:text-gray-400 text-sm focus:outline-none focus:border-gold transition-colors rounded-sm" 
                                />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 block font-bold">Phone Number *</label>
                                <PhoneInputField theme="light" value={phone} onChange={setPhone} required={true} placeholder="Mobile Number" />
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full btn-gold !py-4 shadow-xl mt-4 font-bold tracking-widest text-xs uppercase ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? 'Scheduling Visit...' : 'Book Free Site Visit'}
                            </button>
                            {formError && (
                                <p className="text-xs font-semibold text-red-600 text-center mt-2 font-sans">
                                    {formError}
                                </p>
                            )}
                            
                            <p className="text-[11px] text-gray-500 text-center font-sans mt-3">
                                100% Privacy Guaranteed. We respect your confidentiality.
                            </p>
                        </form>
                    </div>

                </div>
            </div>

            <SuccessModal 
                isOpen={showSuccess} 
                onClose={() => setShowSuccess(false)}
                message="Thank you! Our relationship manager will contact you shortly to confirm your visit."
            />
        </section>
    );
};

export default EnquirySection;
