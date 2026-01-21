import { AlertTriangle, Clock, Shield } from 'lucide-react';

const RisksRecovery = () => {
    const shortTermEffects = [
        'Nausea, vomiting, fever, chills',
        'Infections and inflammation',
        'Lower blood pressure',
        'Fatigue and weakness'
    ];

    const seriousComplications = [
        { name: 'GVHD', description: 'Donor cells attack patient\'s body' },
        { name: 'Graft failure', description: 'Cells fail to produce marrow' },
        { name: 'Infections', description: 'Weakened immune system risk' },
        { name: 'Organ effects', description: 'Liver/lungs may be affected' }
    ];

    return (
        <section className="py-10 bg-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#1a365d] mb-2">
                        Risks & Recovery
                    </h2>
                    <p className="text-gray-600 max-w-xl mx-auto text-sm">
                        Understanding potential risks helps in informed decision-making. Our team minimizes these and supports recovery.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                    {/* Short-Term Side Effects */}
                    <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-white">
                                <Clock className="w-4 h-4" />
                            </div>
                            <h3 className="font-bold text-[#1a365d] text-sm">Short-Term Effects</h3>
                            <span className="text-xs text-amber-600 bg-amber-100 px-2 py-0.5 rounded">Temporary</span>
                        </div>
                        <ul className="space-y-1.5">
                            {shortTermEffects.map((effect, index) => (
                                <li key={index} className="flex items-center gap-2 text-gray-600 text-sm">
                                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                                    {effect}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Serious Complications */}
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center border border-gray-300 shadow-sm">
                                <AlertTriangle className="w-4 h-4 text-black" />
                            </div>
                            <h3 className="font-bold text-[#1a365d] text-sm">Serious Complications</h3>
                            <span className="text-xs text-gray-700 bg-gray-200 px-2 py-0.5 rounded">Monitored</span>
                        </div>
                        <ul className="space-y-2">
                            {seriousComplications.map((item, index) => (
                                <li key={index} className="text-sm">
                                    <span className="font-medium text-[#1a365d]">{item.name}:</span>
                                    <span className="text-gray-600 ml-1">{item.description}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Reassurance */}
                <div className="max-w-4xl mx-auto mt-4">
                    <div className="bg-[#1a365d] rounded-lg p-4 flex items-center gap-4 text-white">
                        <Shield className="w-8 h-8 text-white flex-shrink-0" />
                        <p className="text-sm">
                            <strong>Your Safety is Our Priority.</strong> With advanced monitoring, state-of-the-art facilities, and 24/7 care, our experienced BMT team ensures the best possible outcomes.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RisksRecovery;
