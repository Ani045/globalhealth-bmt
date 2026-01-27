import BMTHeader from '../components/bmt/BMTHeader';
import BMTHero from '../components/bmt/BMTHero';
import WhatIsBMT from '../components/bmt/WhatIsBMT';
import WhyChooseUs from '../components/bmt/WhyChooseFMRI';
import ConditionsTreated from '../components/bmt/ConditionsTreated';
import BMTProcedure from '../components/bmt/BMTProcedure';
import BMTTypes from '../components/bmt/BMTTypes';
import BMTTestimonials from '../components/bmt/BMTTestimonials';
import BMTTechnologies from '../components/bmt/BMTTechnologies';
import RisksRecovery from '../components/bmt/RisksRecovery';
import BMTCTABanner from '../components/bmt/BMTCTABanner';
import BMTFAQSection from '../components/bmt/BMTFAQSection';
import BMTFooter from '../components/bmt/BMTFooter';
import InternationalPatientServices from '../components/InternationalPatientServices';
import TripPlanningTimeline from '../components/TripPlanningTimeline';

const BMTPage = () => {
    return (
        <div className="min-h-screen bg-white">
            <BMTHeader />
            <BMTHero />
            <div id="about-bmt">
                <WhatIsBMT />
            </div>
            <div id="why-fmri">
                <WhyChooseUs />
            </div>
            <ConditionsTreated />
            <BMTCTABanner />
            {/* <div id="procedure">
                <BMTProcedure />
            </div> */}
            <BMTTypes />
            <BMTTechnologies />
            <div id="testimonials">
                <BMTTestimonials />
            </div>
            <RisksRecovery />
            <InternationalPatientServices />
            <TripPlanningTimeline />
            <BMTCTABanner />
            <div id="faq">
                <BMTFAQSection />
            </div>
            <BMTFooter />
        </div>
    );
};

export default BMTPage;
