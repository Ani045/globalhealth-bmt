import { Droplets, Heart, Shield } from 'lucide-react';

const WhatIsBMT = () => {
    return (
        <section className="py-10 bg-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-2">
                        What is Bone Marrow Transplant?
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-sm">
                        A specialized procedure offering potential cure for blood cancers and genetic disorders
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-6 items-center max-w-5xl mx-auto">
                    {/* Left - Image */}
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2070"
                            alt="Bone Marrow Transplant"
                            className="rounded-xl shadow-md w-full h-64 lg:h-80 object-cover"
                        />
                        <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3">
                            <div className="grid grid-cols-3 gap-2 text-center">
                                <div>
                                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mx-auto mb-1 border border-gray-200">
                                        <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
                                    </div>
                                    <p className="text-xs font-medium text-gray-700">Red Blood Cells</p>
                                </div>
                                <div>
                                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-1">
                                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                                    </div>
                                    <p className="text-xs font-medium text-gray-700">White Blood Cells</p>
                                </div>
                                <div>
                                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-1">
                                        <div className="w-3 h-2 bg-purple-500 rounded-full"></div>
                                    </div>
                                    <p className="text-xs font-medium text-gray-700">Platelets</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Explanation */}
                    <div className="space-y-4">
                        <div className="bg-gray-50 rounded-lg p-4 border-l-3 border-[#1a365d]">
                            <h3 className="font-semibold text-[#1a365d] mb-1 flex items-center gap-2 text-sm">
                                <Droplets className="w-4 h-4 text-[#F5A623]" />
                                What is Bone Marrow?
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Bone marrow is the soft, spongy tissue inside certain bones (ribs, vertebrae, sternum, hip bones). It houses <strong>haematopoietic stem cells</strong> – progenitor cells responsible for forming all blood cells.
                            </p>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4 border-l-3 border-[#1a365d]">
                            <h3 className="font-semibold text-[#1a365d] mb-1 flex items-center gap-2 text-sm">
                                <Heart className="w-4 h-4 text-black" />
                                How BMT Works
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                BMT <strong>replaces damaged or diseased marrow</strong> with healthy, functional stem cells. This helps rebuild the patient's blood-forming capacity and immune system.
                            </p>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4 border-l-3 border-green-500">
                            <h3 className="font-semibold text-[#1a365d] mb-1 flex items-center gap-2 text-sm">
                                <Shield className="w-4 h-4 text-green-500" />
                                The Goal
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Offers a <strong>potential cure</strong> for many blood and bone marrow diseases, including various cancers and genetic disorders. A life-saving treatment for eligible patients.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatIsBMT;
