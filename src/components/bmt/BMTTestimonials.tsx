import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const BMTTestimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const scrollToForm = () => {
        const nameField = document.querySelector('input[name="name"]') as HTMLInputElement;
        if (nameField) {
            nameField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
                nameField.focus();
            }, 500);
        }
    };

    const testimonials = [
        {
            name: 'Mrs. Amara Juma',
            location: 'Dar es Salaam, Tanzania',
            treatment: 'Bone Marrow Transplant for Leukemia',
            quote: 'After my leukemia diagnosis, I was devastated. The BMT treatment in India gave me hope and a new lease on life. The medical team was exceptional, and the recovery process was well-managed.',
            rating: 5,
            treatmentYear: '2023'
        },
        {
            name: 'Mr. David Kiprotich',
            location: 'Nairobi, Kenya',
            treatment: 'Allogeneic BMT for Aplastic Anemia',
            quote: 'Finding a matching donor was challenging, but the BMT center made it possible. The comprehensive care and post-transplant support helped me recover completely. I am grateful for this second chance.',
            rating: 5,
            treatmentYear: '2023'
        },
        {
            name: 'Mrs. Fatima Mwangi',
            location: 'Mombasa, Kenya',
            treatment: 'Autologous BMT for Multiple Myeloma',
            quote: 'The BMT procedure was life-changing. The medical expertise and state-of-the-art facilities in India exceeded my expectations. I am now cancer-free and living a normal life.',
            rating: 5,
            treatmentYear: '2024'
        },
        {
            name: 'Mr. Joseph Mwema',
            location: 'Arusha, Tanzania',
            treatment: 'BMT for Thalassemia Major',
            quote: 'My daughter received a bone marrow transplant for thalassemia. The entire team was caring and professional. Today, she is healthy and free from regular blood transfusions.',
            rating: 5,
            treatmentYear: '2024'
        }
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-8 bg-gradient-to-br from-[#FEF3E2] to-[#F7F0E8]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-3">
                        BMT Success Stories from Africa
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Real experiences from African patients who underwent successful bone marrow transplants
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl p-6 lg:p-8 relative shadow-lg border border-gray-100">
                        <Quote className="w-12 h-12 text-[#1a365d]/10 absolute top-4 left-4" />

                        <div className="text-center pt-8">
                            {/* Rating */}
                            <div className="flex justify-center gap-1 mb-4">
                                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-gray-700 text-lg italic mb-6 leading-relaxed max-w-3xl mx-auto">
                                "{testimonials[currentIndex].quote}"
                            </p>

                            {/* Author */}
                            <div className="mb-6">
                                <p className="font-bold text-[#1a365d] text-xl mb-1">{testimonials[currentIndex].name}</p>
                                <p className="text-gray-600 text-sm mb-1">{testimonials[currentIndex].location}</p>
                                <div className="inline-flex items-center gap-2 bg-[#1a365d]/5 px-3 py-1 rounded-full">
                                    <span className="text-[#1a365d] text-sm font-medium">{testimonials[currentIndex].treatment}</span>
                                    <span className="text-gray-500 text-xs">• {testimonials[currentIndex].treatmentYear}</span>
                                </div>
                            </div>

                            {/* Navigation Dots */}
                            <div className="flex justify-center gap-2 mb-6">
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentIndex ? 'bg-[#1a365d] w-8' : 'bg-gray-300'
                                            }`}
                                    />
                                ))}
                            </div>

                            {/* Navigation Arrows */}
                            <div className="flex justify-center gap-4 mb-6">
                                <button
                                    onClick={prevTestimonial}
                                    className="p-3 rounded-full bg-gray-50 hover:bg-gray-100 shadow-sm hover:shadow-md transition-all text-[#1a365d] border border-gray-200"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={nextTestimonial}
                                    className="p-3 rounded-full bg-gray-50 hover:bg-gray-100 shadow-sm hover:shadow-md transition-all text-[#1a365d] border border-gray-200"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-8">
                    <button
                        onClick={scrollToForm}
                        className="bg-[#1a365d] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#2c5282] transition-colors shadow-lg flex items-center gap-2 mx-auto"
                    >
                        <Calendar className="w-5 h-5" />
                        <span>Start Your BMT Journey</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BMTTestimonials;