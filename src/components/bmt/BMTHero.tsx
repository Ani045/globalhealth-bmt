import { useState } from 'react';
import { Shield, Calendar, Award, Clock, Users } from 'lucide-react';

const BMTHero = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        nationality: '',
        phone: '',
        countryCode: '',
        email: '',
        message: ''
    });

    const countries = [
        { name: 'Afghanistan', code: '+93' },
        { name: 'Australia', code: '+61' },
        { name: 'Bangladesh', code: '+880' },
        { name: 'Canada', code: '+1' },
        { name: 'Egypt', code: '+20' },
        { name: 'Ethiopia', code: '+251' },
        { name: 'Germany', code: '+49' },
        { name: 'Ghana', code: '+233' },
        { name: 'India', code: '+91' },
        { name: 'Indonesia', code: '+62' },
        { name: 'Iraq', code: '+964' },
        { name: 'Kenya', code: '+254' },
        { name: 'Kuwait', code: '+965' },
        { name: 'Malaysia', code: '+60' },
        { name: 'Maldives', code: '+960' },
        { name: 'Nepal', code: '+977' },
        { name: 'Nigeria', code: '+234' },
        { name: 'Oman', code: '+968' },
        { name: 'Pakistan', code: '+92' },
        { name: 'Qatar', code: '+974' },
        { name: 'Saudi Arabia', code: '+966' },
        { name: 'South Africa', code: '+27' },
        { name: 'South Sudan', code: '+211' },
        { name: 'Sri Lanka', code: '+94' },
        { name: 'Sudan', code: '+249' },
        { name: 'Tanzania', code: '+255' },
        { name: 'UAE', code: '+971' },
        { name: 'Uganda', code: '+256' },
        { name: 'UK', code: '+44' },
        { name: 'USA', code: '+1' },
        { name: 'Yemen', code: '+967' },
        { name: 'Zambia', code: '+260' },
        { name: 'Zimbabwe', code: '+263' }
    ];

    const handleConsultationClick = () => {
        const formElement = document.getElementById('hero-contact-form');
        if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
                const firstInput = formElement.querySelector('input');
                if (firstInput) (firstInput as HTMLInputElement).focus();
            }, 500);
        }
    };

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const formData = new FormData(e.currentTarget);
            const response = await fetch('https://app.formester.com/forms/yuGPJbd6J/submissions', {
                method: 'POST',
                body: formData,
            });
            if (response.ok) {
                window.location.href = '/thank-you.html';
            }
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = e.target.value;
        if (selectedValue) {
            const [countryName, countryCode] = selectedValue.split('|');
            setFormData(prev => ({
                ...prev,
                nationality: countryName,
                countryCode: countryCode
            }));
        }
    };

    return (
        <section className="relative pt-20 pb-8 lg:pt-16 lg:min-h-[85vh] lg:flex lg:items-center overflow-hidden">
            {/* Desktop Background - Only visible on larger screens */}
            <div
                className="hidden lg:block absolute inset-0 bg-cover bg-center lg:bg-right bg-no-repeat"
                style={{
                    backgroundImage: 'url(https://res.cloudinary.com/damfndmrm/image/upload/v1768981160/Gemini_Generated_Image_fc8ulqfc8ulqfc8u_ovzc5m.png)'
                }}
            >
                {/* Desktop overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
                    {/* Left Content */}
                    <div className="text-[#1a365d] lg:text-white space-y-4 mb-6 lg:mb-0">
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-2 bg-[#1a365d]/10 lg:bg-white/20 backdrop-blur-sm border border-[#1a365d]/20 lg:border-white/30 rounded-full px-3 py-1.5">
                            <Shield className="w-4 h-4 text-[#DC2626]" />
                            <span className="text-[#1a365d] lg:text-white font-medium text-sm">Trusted Medical Tourism Partner</span>
                        </div>

                        {/* Headline */}
                        <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
                            Bone Marrow Transplant
                            <span className="block text-[#DC2626] mt-1">in India</span>
                        </h1>

                        <p className="text-[#1a365d]/80 lg:text-white/90 text-base max-w-md">
                            A potential cure for blood cancers, genetic disorders, and bone marrow diseases. World-class care at affordable prices.
                        </p>

                        {/* Key Highlights */}
                        <div className="flex flex-wrap gap-3 text-sm">
                            <span className="bg-[#1a365d]/10 lg:bg-white/20 text-[#1a365d] lg:text-white px-3 py-1.5 rounded-full flex items-center gap-1">
                                <Award className="w-3 h-3" /> JCI Accredited
                            </span>
                            <span className="bg-[#1a365d]/10 lg:bg-white/20 text-[#1a365d] lg:text-white px-3 py-1.5 rounded-full flex items-center gap-1">
                                <Users className="w-3 h-3" /> Expert BMT Team
                            </span>
                            <span className="bg-[#1a365d]/10 lg:bg-white/20 text-[#1a365d] lg:text-white px-3 py-1.5 rounded-full flex items-center gap-1">
                                <Clock className="w-3 h-3" /> No Wait Time
                            </span>
                        </div>

                        {/* Save Badge */}
                        <span className="inline-block bg-[#DC2626] text-[#fff] px-4 py-2 rounded-lg font-bold text-lg">
                            Save up to 70-80%
                        </span>

                        {/* CTA Button - Desktop Only */}
                        <div className="hidden lg:block pt-2">
                            <button
                                onClick={handleConsultationClick}
                                className="bg-white text-[#1a365d] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2 shadow-lg"
                            >
                                <Calendar className="w-5 h-5" />
                                <span>Get Free Personalized Quote</span>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Image Section */}
                    <div className="lg:hidden mb-6">
                        <div className="relative rounded-xl overflow-hidden shadow-lg">
                            <img
                                src="https://res.cloudinary.com/damfndmrm/image/upload/v1768981160/Gemini_Generated_Image_fc8ulqfc8ulqfc8u_ovzc5m.png"
                                alt="BMT Treatment"
                                className="w-full h-48 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/20 to-transparent"></div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form (Desktop) */}
                    <div className="hidden lg:block bg-white rounded-xl p-5 shadow-xl w-full max-w-sm mx-auto">
                        <div id="hero-contact-form">
                            <div className="text-center mb-4">
                                <h2 className="text-lg font-bold text-[#1a365d]">
                                    Get Free Personalized Quote
                                </h2>
                                <p className="text-gray-500 text-xs">
                                    Connect with our BMT specialists
                                </p>
                            </div>

                            <form accept-charset='UTF-8' action='https://app.formester.com/forms/yuGPJbd6J/submissions' method='POST' onSubmit={handleFormSubmit} className="space-y-2.5">
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                        placeholder="Full Name *"
                                    />
                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                        placeholder="Age *"
                                    />
                                </div>

                                <select
                                    name="countrySelect"
                                    value={formData.nationality && formData.countryCode ? `${formData.nationality}|${formData.countryCode}` : ''}
                                    onChange={handleCountryChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                >
                                    <option value="">Select Country *</option>
                                    {countries.map((country) => (
                                        <option key={country.name} value={`${country.name}|${country.code}`}>
                                            {country.name} ({country.code})
                                        </option>
                                    ))}
                                </select>

                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={formData.countryCode}
                                        readOnly
                                        className="w-16 px-2 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm text-center"
                                        placeholder="Code"
                                    />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                        placeholder="Phone Number *"
                                    />
                                </div>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                    placeholder="Email Address"
                                />

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={2}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none resize-none text-sm"
                                    placeholder="Medical Concerns..."
                                ></textarea>

                                <button
                                    type="submit"
                                    className="w-full bg-[#1a365d] text-white py-2.5 rounded-lg font-semibold hover:bg-[#2c5282] transition-colors text-sm"
                                >
                                    Get Free Quote
                                </button>

                                <p className="text-xs text-gray-400 text-center">
                                    🔒 Your information is secure
                                </p>
                            </form>
                        </div>
                    </div>

                    {/* Mobile Form */}
                    <div className="lg:hidden bg-white rounded-xl p-4 shadow-xl w-full">
                        <div id="hero-contact-form-mobile">
                            <div className="text-center mb-3">
                                <h2 className="text-base font-bold text-[#1a365d]">
                                    Get Free Quote
                                </h2>
                                <p className="text-gray-500 text-xs">
                                    Connect with our BMT specialists
                                </p>
                            </div>

                            <form accept-charset='UTF-8' action='https://app.formester.com/forms/yuGPJbd6J/submissions' method='POST' onSubmit={handleFormSubmit} className="space-y-2">
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                        placeholder="Full Name *"
                                    />
                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                        placeholder="Age *"
                                    />
                                </div>

                                <select
                                    name="countrySelect"
                                    value={formData.nationality && formData.countryCode ? `${formData.nationality}|${formData.countryCode}` : ''}
                                    onChange={handleCountryChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                >
                                    <option value="">Select Country *</option>
                                    {countries.map((country) => (
                                        <option key={country.name} value={`${country.name}|${country.code}`}>
                                            {country.name} ({country.code})
                                        </option>
                                    ))}
                                </select>

                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={formData.countryCode}
                                        readOnly
                                        className="w-16 px-2 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm text-center"
                                        placeholder="Code"
                                    />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                        placeholder="Phone Number *"
                                    />
                                </div>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none text-sm"
                                    placeholder="Email Address"
                                />

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={2}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-[#1a365d] focus:outline-none resize-none text-sm"
                                    placeholder="Medical Concerns..."
                                ></textarea>

                                <button type="submit" className="w-full bg-[#1a365d] text-white py-2.5 rounded-lg font-semibold text-sm">
                                    Get Free Quote
                                </button>

                                <p className="text-xs text-gray-400 text-center">
                                    🔒 Your information is secure
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BMTHero;
