import { User, Users, Baby, Heart, Sparkles } from 'lucide-react';

const BMTTypes = () => {
    const bmtTypes = [
        {
            name: 'Autologous',
            donorSource: "Patient's own stem cells",
            icon: <User className="w-5 h-5" />,
            description: 'Stem cells harvested before chemo/radiation, then thawed and returned.',
            tag: 'Self-donation'
        },
        {
            name: 'Allogeneic',
            donorSource: 'Matched donor',
            icon: <Users className="w-5 h-5" />,
            description: 'Requires HLA test for genetic compatibility between donor and recipient.',
            tag: 'Full/Partial Match'
        },
        {
            name: 'Haploidentical',
            donorSource: 'Parents or children',
            icon: <Heart className="w-5 h-5" />,
            description: 'Allogeneic transplant where the donor is a half match (family member).',
            tag: 'Half Match'
        },
        {
            name: 'Syngeneic',
            donorSource: 'Identical twin',
            icon: <Sparkles className="w-5 h-5" />,
            description: 'Rare Allogeneic transplant using cells from an identical twin.',
            tag: 'Perfect Match'
        },
        {
            name: 'Cord Blood',
            donorSource: 'Umbilical cord',
            icon: <Baby className="w-5 h-5" />,
            description: 'Immature cells reduce need for close match, but recovery may take longer.',
            tag: 'Less Strict'
        }
    ];

    return (
        <section className="py-10 bg-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-2">
                        Types of Bone Marrow Transplant
                    </h2>
                    <p className="text-gray-600 max-w-xl mx-auto text-sm">
                        5 main transplant types based on donor source and compatibility
                    </p>
                </div>

                {/* Compact Types Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 max-w-6xl mx-auto">
                    {bmtTypes.map((type, index) => (
                        <div key={index} className="group bg-gradient-to-br from-white to-gray-50/50 rounded-xl p-4 hover:shadow-lg transition-all duration-300 border border-gray-200 hover:-translate-y-1 hover:border-[#DC2626]/50 hover:from-[#DC2626]/5 hover:to-[#1a365d]/5">
                            {/* Icon and Tag */}
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-[#1a365d] to-[#2d4a6b] rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    {type.icon}
                                </div>
                                <span className="bg-[#DC2626]/10 text-[#DC2626] px-2 py-0.5 rounded-full text-xs font-bold">
                                    {type.tag}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="font-bold text-[#1a365d] text-base mb-2 group-hover:text-[#DC2626] transition-colors leading-tight">{type.name}</h3>

                            {/* Donor Source */}
                            <div className="mb-3">
                                <span className="text-xs text-gray-500">Source:</span>
                                <div className="text-xs text-[#1a365d] font-semibold mt-1">{type.donorSource}</div>
                            </div>

                            {/* Description */}
                            <p className="text-gray-600 text-xs leading-relaxed mb-3">
                                {type.description}
                            </p>

                            {/* Progress bar */}
                            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-[#1a365d] to-[#DC2626] rounded-full w-0 group-hover:w-full transition-all duration-700"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Compact Stats */}
                <div className="mt-8">
                    <div className="grid grid-cols-3 gap-4 max-w-md mx-auto text-center">
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-bold text-[#1a365d]">5</div>
                            <div className="text-xs text-gray-600">BMT Types</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-bold text-[#1a365d]">95%+</div>
                            <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-bold text-[#1a365d]">1000+</div>
                            <div className="text-xs text-gray-600">Transplants</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BMTTypes;
