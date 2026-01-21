import { ClipboardList, FileCheck, Stamp, Shield, Plane, Stethoscope } from 'lucide-react';

const TripPlanningTimeline = () => {
    const scrollToForm = () => {
        const nameField = document.querySelector('input[name="name"]') as HTMLInputElement;
        if (nameField) {
            nameField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
                nameField.focus();
            }, 500);
        }
    };

    const steps = [
        {
            number: 1,
            icon: <ClipboardList className="w-5 h-5" />,
            title: 'Send Your Reports',
            description: 'Share your medical reports for expert review',
            image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            number: 2,
            icon: <Stethoscope className="w-5 h-5" />,
            title: 'Video Consultation',
            description: 'Free consultation with BMT specialists',
            image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=500'
        },
        {
            number: 3,
            icon: <FileCheck className="w-5 h-5" />,
            title: 'Documentation',
            description: 'We guide you through all paperwork',
            image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=500'
        },
        {
            number: 4,
            icon: <Stamp className="w-5 h-5" />,
            title: 'Visa Assistance',
            description: 'Complete e-Medical Visa support',
            image: 'https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            number: 5,
            icon: <Shield className="w-5 h-5" />,
            title: 'Payment & Insurance',
            description: 'Flexible payment options available',
            image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            number: 6,
            icon: <Plane className="w-5 h-5" />,
            title: 'Arrival & Treatment',
            description: 'Airport pickup & dedicated coordinator',
            image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=600'
        }
    ];

    return (
        <section className="py-8 bg-gray-50">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-6">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-2">
                        Plan Your Treatment Journey
                    </h2>
                    <p className="hidden lg:block text-gray-600 text-sm max-w-xl mx-auto">
                        6 simple steps from consultation to treatment with complete support
                    </p>
                </div>

                {/* Mobile: Horizontal scroll like BMT Procedure */}
                <div className="lg:hidden">
                    <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-4">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-72 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all"
                            >
                                {/* Full Size Image */}
                                <div className="h-40 relative">
                                    <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                                    {/* Step badge */}
                                    <div className="absolute top-3 left-3">
                                        <div className="w-8 h-8 bg-[#1a365d] rounded-full flex items-center justify-center text-white text-sm font-bold">
                                            {step.number}
                                        </div>
                                    </div>

                                    {/* Icon badge */}
                                    <div className="absolute top-3 right-3">
                                        <div className="w-8 h-8 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/50 shadow-md">
                                            {step.icon}
                                        </div>
                                    </div>

                                    {/* Title overlay */}
                                    <div className="absolute bottom-3 left-3 right-3">
                                        <div className="text-white text-xs font-bold uppercase tracking-wide">Step {step.number}</div>
                                        <h3 className="text-white text-base font-bold leading-tight">{step.title}</h3>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-4">
                                    <p className="text-gray-700 text-sm leading-relaxed mb-3">{step.description}</p>

                                    {/* Key aspect */}
                                    <div className="flex items-start gap-2 text-xs text-gray-600">
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-1.5 flex-shrink-0"></div>
                                        <span className="leading-relaxed">
                                            {step.number === 1 && "Usually within 24 hours"}
                                            {step.number === 2 && "Free 30-minute consultation"}
                                            {step.number === 3 && "Complete assistance provided"}
                                            {step.number === 4 && "e-Medical Visa processing"}
                                            {step.number === 5 && "Flexible payment plans"}
                                            {step.number === 6 && "24/7 patient support"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Desktop Alternating Timeline Layout */}
                <div className="hidden lg:block max-w-6xl mx-auto">
                    {steps.map((step, index) => (
                        <div key={index} className="relative mb-8 last:mb-0">
                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="absolute left-1/2 transform -translate-x-0.5 top-24 w-1 h-full bg-gradient-to-b from-[#1a365d] to-[#2d4a6b] rounded-full z-0"></div>
                            )}

                            <div className={`flex items-center gap-8 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                                {/* Content Card */}
                                <div className="w-2/5">
                                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group relative">
                                        {/* Decorative corner gradient */}
                                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gray-200/20 to-transparent rounded-bl-3xl"></div>

                                        <div className="flex h-56">
                                            {/* Enhanced Full Height Image on Left */}
                                            <div className="w-2/5 h-full relative overflow-hidden">
                                                <img
                                                    src={step.image}
                                                    alt={step.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                                                {/* Enhanced Step number overlay */}
                                                <div className="absolute top-4 left-4">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-[#1a365d] to-[#2d4a6b] rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-xl border-2 border-white/30">
                                                        {step.number}
                                                    </div>
                                                </div>

                                                {/* Icon overlay */}
                                                <div className="absolute bottom-4 left-4">
                                                    <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/30">
                                                        {step.icon}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Enhanced Text Content on Right */}
                                            <div className="w-3/5 p-6 flex flex-col justify-center relative">
                                                <div className="flex items-center gap-2 mb-4">
                                                    <div className="w-8 h-8 bg-gradient-to-br from-[#1a365d] to-[#2d4a6b] rounded-xl flex items-center justify-center text-white shadow-md">
                                                        {step.icon}
                                                    </div>
                                                    <span className="text-xs text-[#1a365d] font-bold uppercase tracking-wide bg-gray-100 px-2 py-1 rounded-full">Step {step.number}</span>
                                                </div>
                                                <h3 className="text-xl font-bold text-[#1a365d] mb-3 transition-colors leading-tight">{step.title}</h3>
                                                <p className="text-gray-600 text-sm mb-5 leading-relaxed">{step.description}</p>

                                                {/* Enhanced Additional details */}
                                                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 backdrop-blur-sm">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-4 h-4 bg-gray-400 rounded-full flex-shrink-0 shadow-sm"></div>
                                                        <span className="text-sm text-[#1a365d] font-bold">
                                                            {step.number === 1 && "Usually within 24 hours"}
                                                            {step.number === 2 && "Free 30-minute consultation"}
                                                            {step.number === 3 && "Complete assistance provided"}
                                                            {step.number === 4 && "e-Medical Visa processing"}
                                                            {step.number === 5 && "Flexible payment plans"}
                                                            {step.number === 6 && "24/7 patient support"}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Enhanced Center Step Circle */}
                                <div className="w-1/5 flex justify-center">
                                    <div className="flex flex-col items-center">
                                        <div className="w-20 h-20 bg-gradient-to-br from-[#1a365d] via-[#2d4a6b] to-[#1a365d] rounded-2xl flex items-center justify-center text-white shadow-2xl relative z-10 border-4 border-white group-hover:scale-110 transition-transform duration-500">
                                            <div className="w-8 h-8">
                                                {step.icon}
                                            </div>
                                        </div>
                                        <div className={`mt-4 text-center ${index % 2 === 1 ? 'text-right' : 'text-left'} w-full`}>
                                            <div className="w-16 h-2 bg-[#1a365d] rounded-full mx-auto shadow-sm"></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Enhanced Spacer for alternating layout */}
                                <div className="w-2/5 flex justify-center items-center">
                                    {index % 2 === 0 ? (
                                        <div className="text-right">
                                            <div className="text-6xl font-bold text-[#1a365d]/5 transition-colors duration-500">{step.number}</div>
                                            <div className="text-xs text-gray-400 mt-2 font-medium">Step {step.number}</div>
                                        </div>
                                    ) : (
                                        <div className="text-left">
                                            <div className="text-6xl font-bold text-[#1a365d]/5 transition-colors duration-500">{step.number}</div>
                                            <div className="text-xs text-gray-400 mt-2 font-medium">Step {step.number}</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Compact CTA Section */}
                <div className="mt-6 text-center">
                    <button
                        onClick={scrollToForm}
                        className="bg-[#1a365d] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2c5282] transition-colors text-sm"
                    >
                        Start Your Journey Today
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TripPlanningTimeline;
