import { Award, Users, Stethoscope, Building } from 'lucide-react';

const WhyChooseUs = () => {
    const pillars = [
        {
            icon: <Award className="w-6 h-6" />,
            title: 'JCI Accreditation',
            description: 'Gold Seal of Approval® for Hospital Accreditation, symbolizing commitment to safe and effective patient care.'
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: 'Expert Faculty',
            description: 'Highly reputed clinicians and super-sub-specialists with decades of combined experience in hematology and oncology.'
        },
        {
            icon: <Stethoscope className="w-6 h-6" />,
            title: 'Specialized Care',
            description: 'Dedicated BMT specialists leading the procedure with advanced protocols and personalized treatment plans.'
        },
        {
            icon: <Building className="w-6 h-6" />,
            title: 'World-Class Infrastructure',
            description: 'State-of-the-art facilities built on four pillars: Talent, Technology, Service, and Infrastructure.'
        }
    ];

    return (
        <section className="py-8 bg-gradient-to-br from-gray-50 to-gray-100/50">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-3">
                        Why Choose Us for BMT?
                    </h2>
                    <p className="hidden lg:block text-gray-600 max-w-2xl mx-auto text-sm lg:text-base">
                        Multi-super-speciality, quaternary care center providing highest standards of clinical excellence and patient safety
                    </p>
                </div>

                {/* Pillars Grid */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
                    {pillars.map((pillar, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 group hover:-translate-y-1"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 bg-gradient-to-br from-[#1a365d] to-[#2d4a6b] rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                                {pillar.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-bold text-[#1a365d] mb-3 transition-colors">
                                {pillar.title}
                            </h3>

                            {/* Description */}
                            <p className="hidden lg:block text-gray-600 text-sm leading-relaxed">
                                {pillar.description}
                            </p>

                            {/* Decorative element */}
                            <div className="mt-4 h-1 w-12 bg-[#1a365d] rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                    ))}
                </div>

                {/* Additional Trust Indicators */}
                <div className="mt-10 pt-8 border-t border-gray-200">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all group">
                            <div className="text-3xl font-bold text-[#1a365d] mb-2 transition-colors">25+</div>
                            <div className="text-gray-600 text-sm font-medium">Years Experience</div>
                        </div>
                        <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all group">
                            <div className="text-3xl font-bold text-[#1a365d] mb-2 transition-colors">1000+</div>
                            <div className="text-gray-600 text-sm font-medium">Successful BMTs</div>
                        </div>
                        <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all group">
                            <div className="text-3xl font-bold text-[#1a365d] mb-2 transition-colors">95%+</div>
                            <div className="text-gray-600 text-sm font-medium">Success Rate</div>
                        </div>
                        <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all group">
                            <div className="text-3xl font-bold text-[#1a365d] mb-2 transition-colors">50+</div>
                            <div className="text-gray-600 text-sm font-medium">Countries Served</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
