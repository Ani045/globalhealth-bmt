import { FileText, CreditCard, Plane, Users, Home, HeartPulse, Stethoscope } from 'lucide-react';

const InternationalPatientServices = () => {
    const services = [
        {
            icon: <Stethoscope className="w-5 h-5" />,
            title: 'Pre-Medical Consultation',
            description: 'Free video consultation'
        },
        {
            icon: <FileText className="w-5 h-5" />,
            title: 'Treatment Plan',
            description: 'Detailed cost estimate'
        },
        {
            icon: <CreditCard className="w-5 h-5" />,
            title: 'Visa Assistance',
            description: 'Complete support'
        },
        {
            icon: <Plane className="w-5 h-5" />,
            title: 'Airport Transfer',
            description: 'Pickup & drop'
        },
        {
            icon: <Users className="w-5 h-5" />,
            title: 'Coordinator',
            description: '24/7 assistance'
        },
        {
            icon: <Home className="w-5 h-5" />,
            title: 'Accommodation',
            description: 'Comfortable stay'
        },
        {
            icon: <HeartPulse className="w-5 h-5" />,
            title: 'Post Care',
            description: 'Virtual follow-ups'
        }
    ];

    return (
        <section className="py-8 bg-[#1a365d]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-6">
                    <h2 className="text-xl lg:text-2xl font-bold text-white mb-2">
                        Services for International Patients
                    </h2>
                    <p className="text-white/70 text-sm max-w-md mx-auto">
                        Complete end-to-end support for your medical journey
                    </p>
                </div>

                {/* Mobile: Horizontal scroll, Desktop: Grid */}
                <div className="flex lg:grid lg:grid-cols-7 gap-3 overflow-x-auto pb-4 lg:pb-0 lg:overflow-visible scrollbar-hide">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-28 lg:w-auto bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center hover:bg-white/20 transition-all border border-white/10"
                        >
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 shadow-sm border border-gray-200">
                                <div className="text-black">
                                    {service.icon}
                                </div>
                            </div>
                            <h3 className="font-semibold text-white text-xs mb-0.5 leading-tight">
                                {service.title}
                            </h3>
                            <p className="text-white/60 text-[10px]">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom Stats */}
                <div className="flex justify-center gap-4 lg:gap-8 mt-6 flex-wrap">
                    <div className="flex items-center gap-2 text-white/80 text-xs">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span>Available 24/7</span>
                    </div>
                    <div className="text-white/80 text-xs">🌍 50+ Countries Served</div>
                    <div className="text-white/80 text-xs">⭐ 4.9 Patient Rating</div>
                </div>
            </div>
        </section >
    );
};

export default InternationalPatientServices;
