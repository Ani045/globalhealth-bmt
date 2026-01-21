import { ArrowRight, Phone } from 'lucide-react';

const BMTCTABanner = () => {
    const scrollToForm = () => {
        const nameField = document.querySelector('input[name="name"]') as HTMLInputElement;
        if (nameField) {
            nameField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
                nameField.focus();
            }, 500);
        }
    };

    return (
        <section className="py-8 bg-gradient-to-r from-[#1a365d] to-[#2c5282]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                    {/* Left content */}
                    <div className="text-center lg:text-left">
                        <h2 className="text-xl lg:text-2xl font-bold text-white mb-1">
                            Ready to Take the <span className="text-[#DC2626]">First Step?</span>
                        </h2>
                        <p className="text-white/80 text-sm max-w-md">
                            Connect with our BMT specialists for a free consultation
                        </p>
                    </div>

                    {/* Right CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={scrollToForm}
                            className="bg-[#DC2626] text-[#fff] px-5 py-2.5 rounded-lg font-bold hover:bg-[#EF4444] transition-colors flex items-center gap-2 justify-center text-sm"
                        >
                            Get Free Quote
                            <ArrowRight className="w-4 h-4" />
                        </button>
                        <a
                            href="tel:+919999999999"
                            className="bg-white/10 border border-white/30 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-white/20 transition-colors flex items-center gap-2 justify-center text-sm"
                        >
                            <Phone className="w-4 h-4" />
                            Call Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BMTCTABanner;
