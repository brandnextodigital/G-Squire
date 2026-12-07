import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const PhoneInputField = ({ value, onChange, theme = 'dark', placeholder = "Phone Number *", required = true }) => {
    const isDark = theme === 'dark';
    const isModal = theme === 'modal';

    return (
        <div className="phone-input-container">
            <style>{`
                .phone-input-container .react-tel-input .form-control {
                    width: 100%;
                }
                .phone-input-container .react-tel-input .country-list .country:hover, 
                .phone-input-container .react-tel-input .country-list .country.highlight {
                    background-color: #f0f6fd;
                }
                .phone-input-container .react-tel-input .selected-flag:hover, 
                .phone-input-container .react-tel-input .selected-flag:focus {
                    background-color: transparent !important;
                }
                .phone-input-container .react-tel-input .flag-dropdown.open {
                    background-color: transparent !important;
                }
                .phone-input-container .react-tel-input .form-control:focus::placeholder {
                    color: transparent;
                }
            `}</style>
            <PhoneInput
                country={'in'}
                preferredCountries={['in']}
                countryCodeEditable={false}
                value={value}
                onChange={onChange}
                enableSearch={true}
                placeholder={placeholder}
                inputProps={{
                    required: required,
                }}
                inputClass={`!w-full !text-sm !transition-colors focus:!outline-none focus:!border-[var(--color-gold,#1b4b8a)] focus:!shadow-none ${
                    isModal ? '!rounded !border-gray-200 !bg-white !text-[#222222] !h-[46px] placeholder:!text-[#9ca3af]' : '!rounded-none'
                } ${
                    isDark && !isModal
                        ? '!bg-white/10 !border-white/20 !text-white !h-[38px] placeholder:!text-white/80'
                        : !isModal ? '!bg-gray-50 !border-gray-200 !text-[#222222] !h-[38px] placeholder:!text-gray-400' : ''
                }`}
                buttonClass={`!border-r-0 !bg-transparent ${isModal ? '!rounded-l !border-gray-200 hover:!bg-gray-50' : '!rounded-none'} ${
                    isDark && !isModal
                        ? '!border-white/20 !bg-transparent hover:!bg-white/10'
                        : !isModal ? '!border-gray-200 !bg-gray-50 hover:!bg-gray-100' : ''
                }`}
                dropdownClass="!text-[#222222] !bg-white !shadow-xl !rounded !border-gray-200"
            />
        </div>
    );
};

export default PhoneInputField;
