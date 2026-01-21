import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const BMTFAQSection = () => {
    const [openFAQ, setOpenFAQ] = useState<number | null>(0);

    const faqs = [
        {
            question: "What is the success rate of Bone Marrow Transplant?",
            answer: "Success rates range from 60-90% depending on transplant type, patient's condition, age, and overall health. Our experienced team and advanced facilities help achieve optimal outcomes."
        },
        {
            question: "How long does the BMT procedure take?",
            answer: "The transplant infusion takes 1-5 hours. The entire process including conditioning takes 1-2 weeks. Post-transplant recovery requires 2-4 weeks hospitalization, followed by outpatient follow-ups."
        },
        {
            question: "What is the cost of BMT in India?",
            answer: "BMT in India typically costs 70-80% less than in the US, UK, or other Western countries. Contact us for a personalized quote based on your specific condition."
        },
        {
            question: "How do I find a matching donor?",
            answer: "Donors are typically found among family members (siblings have 25% chance of perfect match). For patients without matched family donors, we search international registries or consider haploidentical transplants."
        },
        {
            question: "What is Graft-versus-Host Disease (GVHD)?",
            answer: "GVHD is when donor cells attack patient's tissues. It can be acute (within 100 days) or chronic. Our team has extensive experience managing GVHD with medications and supportive care."
        },
        {
            question: "How long is the recovery period?",
            answer: "Initial recovery: 2-4 weeks in hospital. Full immune system recovery: 6-12 months. Most patients return to normal activities within 3-6 months."
        }
    ];

    return (
        <section className="py-10 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-2">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-600 text-sm">
                        Get answers to common questions about BMT
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-2">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                            <button
                                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                                className="w-full px-4 py-3 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-medium text-[#1a365d] pr-4 text-sm">{faq.question}</span>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${openFAQ === index ? 'bg-[#1a365d] text-white' : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    {openFAQ === index ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                </div>
                            </button>
                            {openFAQ === index && (
                                <div className="px-4 pb-3">
                                    <p className="text-gray-600 text-sm border-t border-gray-100 pt-3">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="text-center mt-6">
                    <button
                        onClick={() => {
                            const heroForm = document.getElementById('hero-contact-form');
                            if (heroForm) heroForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        className="bg-[#1a365d] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2c5282] transition-colors text-sm"
                    >
                        Ask Our BMT Experts
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BMTFAQSection;
