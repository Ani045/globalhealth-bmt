import { Phone, MessageCircle } from 'lucide-react';

const BMTFooter = () => {
    const scrollToForm = () => {
        const nameField = document.querySelector('input[name="name"]') as HTMLInputElement;
        if (nameField) {
            nameField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
                nameField.focus();
            }, 500);
        }
    };

    const phoneNumber = '+919821944337';
    const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`;

    return (
        <footer className="bg-[#1a365d] text-white py-8">
            <div className="container mx-auto px-6">
                {/* Main CTA Section */}
                <div className="text-center mb-6">
                    <h2 className="text-xl lg:text-2xl font-bold mb-2">
                        Start Your BMT Journey Today
                    </h2>
                    <p className="text-white/70 mb-4 max-w-xl mx-auto text-sm">
                        Get a free personalized quote for Bone Marrow Transplant. Our team is ready to assist you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                            onClick={scrollToForm}
                            className="bg-[#DC2626] text-[#fff] px-8 py-3 rounded-lg font-bold hover:bg-[#EF4444] transition-colors shadow-lg"
                        >
                            Get Free Quote
                        </button>
                        <a
                            href={`tel:${phoneNumber}`}
                            className="bg-white/10 border border-white/30 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors flex items-center gap-2 justify-center"
                        >
                            <Phone className="w-4 h-4" />
                            +91 98219 44337
                        </a>
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1da851] transition-colors flex items-center gap-2 justify-center"
                        >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp
                        </a>
                    </div>
                </div>

                {/* Bottom Footer with Logo */}
                <div className="border-t border-white/20 pt-4 text-center">
                    <div className="flex flex-col items-center gap-3">
                        {/* Logo - White version */}
                        <div className="flex items-center">
                            <img
                                src="https://res.cloudinary.com/damfndmrm/image/upload/v1767612882/logo_oktwdd.png"
                                alt="NEWLIFE GLOBAL-HEALTHCARE"
                                className="h-12 lg:h-14 w-auto object-contain brightness-0 invert"
                            />
                        </div>
                        <div className="text-white/50 text-xs">
                            © 2025 NEWLIFE GLOBAL-HEALTHCARE. All rights reserved. | JCI Accredited Healthcare Provider
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default BMTFooter;

