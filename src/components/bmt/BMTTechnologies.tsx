import { useState } from 'react';
import { Microscope, Cpu, Shield, Zap, FlaskConical, Scan, ChevronLeft, ChevronRight } from 'lucide-react';

const BMTTechnologies = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTech = () => {
        setCurrentIndex((prev) => (prev + 1) % technologies.length);
    };

    const prevTech = () => {
        setCurrentIndex((prev) => (prev - 1 + technologies.length) % technologies.length);
    };

    const technologies = [
        {
            icon: <FlaskConical className="w-6 h-6" />,
            title: 'Advanced Flow Cytometry',
            description: 'Precision cell analysis for donor matching and disease monitoring using state-of-the-art multiparameter flow cytometers.',
            highlight: 'Industry Leading'
        },
        {
            icon: <Microscope className="w-6 h-6" />,
            title: 'CliniMACS Cell Separation',
            description: 'Automated magnetic cell separation technology for purifying stem cells with exceptional purity and viability.',
            highlight: 'FDA Approved'
        },
        {
            icon: <Cpu className="w-6 h-6" />,
            title: 'Real-time PCR Monitoring',
            description: 'Continuous molecular monitoring of minimal residual disease and engraftment using advanced PCR techniques.',
            highlight: 'Real-time Results'
        },
        {
            icon: <Shield className="w-6 h-6" />,
            title: 'HEPA Filtered BMT Suites',
            description: 'Ultra-clean environment with positive pressure rooms and advanced air filtration systems to prevent infections.',
            highlight: 'ISO Class 5'
        },
        {
            icon: <Scan className="w-6 h-6" />,
            title: 'HLA Typing Technology',
            description: 'High-resolution HLA typing using next-generation sequencing for precise donor-recipient matching.',
            highlight: '11/12 Match Precision'
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: 'Cryopreservation Systems',
            description: 'Advanced controlled-rate freezing and storage systems maintaining cell viability for long-term preservation.',
            highlight: '98% Viability'
        }
    ];

    return (
        <section className="py-8 bg-gradient-to-br from-[#1a365d] to-[#2d4a6b] text-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl lg:text-3xl font-bold mb-3">
                        Cutting-Edge BMT Technologies
                    </h2>
                    <p className="text-white/90 max-w-2xl mx-auto text-sm lg:text-base">
                        Advanced medical technologies ensuring the highest success rates and safety standards in bone marrow transplantation
                    </p>
                </div>

                {/* Mobile Slider */}
                <div className="lg:hidden">
                    <div className="relative">
                        {/* Current Technology Card */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 mx-4 relative">
                            {/* Decorative background element */}
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gray-200/20 to-transparent rounded-bl-xl"></div>

                            {/* Highlight Badge */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-black shadow-lg border border-gray-200">
                                    {technologies[currentIndex].icon}
                                </div>
                                <span className="bg-white/20 text-white px-3 py-1.5 rounded-full text-xs font-bold">
                                    {technologies[currentIndex].highlight}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold mb-4 text-white">
                                {technologies[currentIndex].title}
                            </h3>

                            {/* Description */}
                            <p className="text-white/80 text-sm leading-relaxed mb-4">
                                {technologies[currentIndex].description}
                            </p>

                            {/* Progress indicator */}
                            <div className="flex items-center justify-between">
                                <div className="text-xs text-white/60">
                                    Technology {currentIndex + 1} of {technologies.length}
                                </div>
                                <div className="w-12 h-1 bg-white/20 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-white rounded-full transition-all duration-300"
                                        style={{ width: `${((currentIndex + 1) / technologies.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="flex justify-between items-center mt-6 px-4">
                            <button
                                onClick={prevTech}
                                className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-colors"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>

                            {/* Step Indicators */}
                            <div className="flex gap-2">
                                {technologies.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-white w-6' : 'bg-white/30'
                                            }`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={nextTech}
                                className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-colors"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Desktop Grid */}
                <div className="hidden lg:grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {technologies.map((tech, index) => (
                        <div
                            key={index}
                            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 group"
                        >
                            {/* Highlight Badge */}
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-black shadow-sm border border-gray-200 group-hover:scale-110 transition-transform duration-300">
                                    {tech.icon}
                                </div>
                                <span className="bg-white/20 text-white px-2 py-1 rounded-full text-xs font-medium">
                                    {tech.highlight}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-bold mb-3 transition-colors">
                                {tech.title}
                            </h3>

                            {/* Description */}
                            <p className="text-white/80 text-sm leading-relaxed">
                                {tech.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA Section */}
                <div className="text-center mt-10 pt-8 border-t border-white/20">
                    <div className="max-w-3xl mx-auto">
                        <h3 className="text-xl font-bold mb-3 text-white">
                            World-Class Technology. Affordable Care.
                        </h3>
                        <p className="text-white/90 text-sm mb-6">
                            Access the same advanced BMT technologies used in leading medical centers worldwide,
                            at a fraction of the cost, with outcomes that meet international standards.
                        </p>
                        <div className="grid md:grid-cols-3 gap-4 text-center">
                            <div className="bg-white/10 rounded-lg p-4">
                                <div className="text-2xl font-bold text-white">95%+</div>
                                <div className="text-white/80 text-sm">Success Rate</div>
                            </div>
                            <div className="bg-white/10 rounded-lg p-4">
                                <div className="text-2xl font-bold text-white">70-80%</div>
                                <div className="text-white/80 text-sm">Cost Savings</div>
                            </div>
                            <div className="bg-white/10 rounded-lg p-4">
                                <div className="text-2xl font-bold text-white">1000+</div>
                                <div className="text-white/80 text-sm">BMTs Done</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BMTTechnologies;