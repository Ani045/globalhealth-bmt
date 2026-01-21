import { useState } from 'react';
import { Syringe, Radiation, Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const BMTProcedure = () => {
    const [currentStep, setCurrentStep] = useState(0);

    const nextStep = () => {
        setCurrentStep((prev) => (prev + 1) % steps.length);
    };

    const prevStep = () => {
        setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length);
    };
    const steps = [
        {
            step: 1,
            title: 'Collection of Stem Cells',
            icon: <Syringe className="w-5 h-5" />,
            image: 'https://res.cloudinary.com/damfndmrm/image/upload/v1768996870/Gemini_Generated_Image_8gtn5e8gtn5e8gtn_itzvq1.png',
            description: 'Healthy stem cells are harvested from peripheral blood (most common), bone marrow, or umbilical cord blood.',
            details: ['Peripheral Blood: Medication + leukapheresis', 'Bone Marrow: Direct extraction from hipbone', 'Cord Blood: From newborn\'s umbilical cord']
        },
        {
            step: 2,
            title: 'Conditioning',
            icon: <Radiation className="w-5 h-5" />,
            image: 'https://res.cloudinary.com/damfndmrm/image/upload/v1768996870/Gemini_Generated_Image_mjnj74mjnj74mjnj_kqifod.png',
            description: 'High-dose chemotherapy or radiation therapy to prepare the body. Takes about a week.',
            details: ['Removes diseased bone marrow', 'Suppresses immune system', 'Creates space for new cells']
        },
        {
            step: 3,
            title: 'Transplant',
            icon: <Heart className="w-5 h-5" />,
            image: 'https://res.cloudinary.com/damfndmrm/image/upload/v1768996862/Gemini_Generated_Image_ivjtjiivjtjiivjt_u7q5qb.png',
            description: 'Stem cells are transferred through a central line. Painless process, patient stays awake.',
            details: ['Cells migrate to bone marrow', 'Begin producing new blood cells', 'Recovery: 2-4 weeks to normalize']
        }
    ];

    return (
        <section className="py-8 bg-gradient-to-br from-gray-50 to-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-3">
                        Your BMT Journey: Step-by-Step
                    </h2>
                    <p className="hidden lg:block text-gray-600 max-w-2xl mx-auto text-sm lg:text-base">
                        A comprehensive three-phase treatment approach carried out by experienced BMT specialists in world-class facilities
                    </p>
                </div>

                {/* Mobile: Horizontal scroll like Services */}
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
                                            {step.step}
                                        </div>
                                    </div>

                                    {/* Icon badge */}
                                    <div className="absolute top-3 right-3">
                                        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                                            {step.icon}
                                        </div>
                                    </div>

                                    {/* Title overlay */}
                                    <div className="absolute bottom-3 left-3 right-3">
                                        <div className="text-white text-xs font-bold uppercase tracking-wide">Step {step.step}</div>
                                        <h3 className="text-white text-base font-bold leading-tight">{step.title}</h3>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-4">
                                    <p className="text-gray-700 text-sm leading-relaxed mb-3">{step.description}</p>

                                    {/* Key aspects - simplified */}
                                    <div className="space-y-2">
                                        {step.details.slice(0, 2).map((detail, idx) => (
                                            <div key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-1.5 flex-shrink-0"></div>
                                                <span className="leading-relaxed">{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Desktop Timeline */}
                <div className="hidden lg:block max-w-4xl mx-auto">
                    {steps.map((step, index) => (
                        <div key={index} className="relative mb-8 last:mb-0">
                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="absolute left-6 top-16 w-0.5 h-full bg-gray-200 z-0"></div>
                            )}

                            <div className="flex gap-4">
                                {/* Step Icon */}
                                <div className="flex-shrink-0 w-12 h-12 bg-[#1a365d] rounded-lg flex items-center justify-center text-white shadow-sm z-10">
                                    {step.icon}
                                </div>

                                {/* Enhanced Content Card */}
                                <div className="flex-1 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group relative">
                                    {/* Decorative corner gradient */}
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gray-200/20 to-transparent rounded-bl-3xl"></div>

                                    <div className="md:flex h-56">
                                        {/* Enhanced Full Height Image on Left */}
                                        <div className="md:w-2/5 h-full relative overflow-hidden">
                                            <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                                            {/* Enhanced Step number overlay */}
                                            <div className="absolute top-4 left-4">
                                                <div className="w-10 h-10 bg-gradient-to-br from-[#1a365d] to-[#2d4a6b] rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-xl border-2 border-white/30">
                                                    {step.step}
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
                                        <div className="p-6 md:w-3/5 flex flex-col justify-center relative">
                                            <div className="flex items-center gap-2 mb-4">
                                                <div className="w-8 h-8 bg-gradient-to-br from-[#1a365d] to-[#2d4a6b] rounded-xl flex items-center justify-center text-white shadow-md">
                                                    {step.icon}
                                                </div>
                                                <span className="text-xs text-[#1a365d] font-bold uppercase tracking-wide bg-gray-100 px-2 py-1 rounded-full">Step {step.step}</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-[#1a365d] mb-3 transition-colors leading-tight">{step.title}</h3>
                                            <p className="text-gray-600 text-sm mb-4 leading-relaxed">{step.description}</p>

                                            {/* Enhanced details list */}
                                            <div className="space-y-2">
                                                {step.details.map((detail, idx) => (
                                                    <div key={idx} className="flex items-center gap-3 text-xs text-gray-600">
                                                        <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0 shadow-sm"></div>
                                                        <span className="leading-relaxed">{detail}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Journey Summary */}
                <div className="mt-16 bg-gradient-to-r from-[#1a365d] via-[#2d4a6b] to-[#1a365d] rounded-3xl p-8 lg:p-12 text-white shadow-2xl">
                    <div className="text-center">
                        <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-white">
                            Your Complete Recovery Timeline
                        </h3>
                        <p className="text-white/90 max-w-4xl mx-auto mb-8 text-lg">
                            From initial consultation to full recovery, we guide you through every step with personalized care,
                            advanced technology, and comprehensive support services.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 text-center max-w-4xl mx-auto">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                                <div className="text-3xl font-bold text-white mb-2">2-4 weeks</div>
                                <div className="text-white/80 text-base font-medium">Initial Recovery</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                                <div className="text-3xl font-bold text-[#DC2626] mb-2">3-6 months</div>
                                <div className="text-white/80 text-base font-medium">Complete Engraftment</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                                <div className="text-3xl font-bold text-[#DC2626] mb-2">12+ months</div>
                                <div className="text-white/80 text-base font-medium">Full Recovery</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BMTProcedure;
