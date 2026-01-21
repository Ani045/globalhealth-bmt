import { Activity, Dna, Radiation } from 'lucide-react';

const ConditionsTreated = () => {
    const conditions = [
        {
            category: 'Blood & Marrow Cancers',
            icon: <Activity className="w-5 h-5" />,
            image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=2071',
            items: ['Acute Myeloid Leukemia', 'Acute Lymphocytic Leukemia', 'Chronic Lymphocytic Leukemia', 'Multiple Myeloma', 'Hodgkin\'s Lymphoma', 'Non-Hodgkin\'s Lymphoma']
        },
        {
            category: 'Genetic Disorders',
            icon: <Dna className="w-5 h-5" />,
            image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=2070',
            items: ['Sickle Cell Anaemia', 'Thalassemia', 'Aplastic Anemia', 'Fanconi Anemia', 'Diamond-Blackfan Anemia']
        },
        {
            category: 'Other Indications',
            icon: <Radiation className="w-5 h-5" />,
            image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070',
            items: ['Congenital Neutropenia', 'Bone Marrow Damage (Chemo)', 'Bone Marrow Damage (Radiation)', 'Primary Immunodeficiency', 'Myelodysplastic Syndromes']
        }
    ];

    return (
        <section className="py-10 bg-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-2">
                        Conditions Treated by BMT
                    </h2>
                    <p className="text-gray-600 max-w-xl mx-auto text-sm">
                        Bone marrow transplant offers hope for serious blood disorders, cancers, and genetic conditions
                    </p>
                </div>

                {/* Conditions Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 max-w-5xl mx-auto">
                    {conditions.map((condition, index) => (
                        <div key={index} className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            {/* Icon Header Section */}
                            <div className="bg-gradient-to-r from-[#1a365d] to-[#2d4a6b] p-4 text-center">
                                {/* Icon */}
                                <div className="flex items-center justify-center gap-3">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white">
                                        {condition.icon}
                                    </div>
                                    <div className="text-left">
                                        <h3 className="text-white font-bold text-base group-hover:text-[#DC2626] transition-colors">{condition.category}</h3>
                                        <div className="w-12 h-0.5 bg-[#DC2626] rounded-full mt-1"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-4">
                                <div className="space-y-2">
                                    {condition.items.map((item, itemIndex) => (
                                        <div key={itemIndex} className="flex items-start gap-2 text-sm">
                                            <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full mt-2 flex-shrink-0"></div>
                                            <span className="text-gray-700 leading-relaxed">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                
                                {/* Bottom Stats */}
                                <div className="mt-4 pt-3 border-t border-gray-100 text-center">
                                    <span className="text-xs text-[#1a365d] font-semibold bg-[#1a365d]/10 px-2 py-1 rounded-full">
                                        {condition.items.length} Treatable Conditions
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Information */}
                <div className="mt-8 text-center">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-bold text-[#1a365d]">20+</div>
                            <div className="text-xs text-gray-600">Conditions</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-bold text-[#1a365d]">95%+</div>
                            <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-bold text-[#1a365d]">1000+</div>
                            <div className="text-xs text-gray-600">Lives Saved</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-bold text-[#1a365d]">25+</div>
                            <div className="text-xs text-gray-600">Years Exp</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ConditionsTreated;
