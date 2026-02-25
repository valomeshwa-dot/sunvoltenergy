import HeroSection from '../components/HeroSection';
import BenefitsSection from '../components/BenefitsSection';
import SolutionsSection from '../components/SolutionsSection';
import SubsidySection from '../components/SubsidySection';
import ProcessSection from '../components/ProcessSection';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import { motion } from 'framer-motion';

const Residential = () => {
    const benefits = [
        {
            icon: 'savings',
            title: '90% Bill Reduction',
            description: 'Architect your energy consumption to near-zero levels and insulate your wealth from rising grid tariffs.'
        },
        {
            icon: 'payments',
            title: 'Zero Interest EMI',
            description: 'Switch to solar with intelligent financing. Your monthly energy savings cover your asset installments effortlessly.'
        },
        {
            icon: 'verified_user',
            title: '25Y Elite Shield',
            description: 'Our Tier-1 architecture is engineered for quarter-century endurance with real-time AI performance monitoring.'
        }
    ];

    const solutions = [
        {
            id: 'on-grid',
            title: 'Grid-Connected Alpha',
            description: 'Engineered for urban efficiency. Seamlessly export surplus generation to the smart grid via net-metering.',
            image: 'https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=1374&auto=format&fit=crop'
        },
        {
            id: 'hybrid',
            title: 'Hybrid Resilience',
            description: 'The ultimate energy fortress. Combine grid connectivity with high-capacity lithium storage for 24/7 autonomy.',
            image: 'https://images.unsplash.com/photo-1548613053-2200fd613e09?q=80&w=1287&auto=format&fit=crop'
        },
        {
            id: 'off-grid',
            title: 'Off-Grid Autonomy',
            description: 'Total independence from the utility grid. Ideal for remote estates and areas with frequent power instability.',
            image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1200&auto=format&fit=crop'
        }
    ];

    const steps = [
        { icon: 'search', title: 'Asset Audit', description: 'Advanced photogrammetry and consumption analysis of your residence.' },
        { icon: 'architecture', title: 'Blueprint', description: 'High-fidelity 3D modeling to ensure maximum photon capture.' },
        { icon: 'handyman', title: 'Deployment', description: 'Elite engineering team deploys your array with surgical precision.' },
        { icon: 'task_alt', title: 'Commission', description: 'Net-metering activation and integration with the Sunvolt App.' }
    ];

    const faqs = [
        {
            question: "How long is the deployment cycle?",
            answer: "From contract finalization to physical installation typically takes 48-72 hours. Net-metering approvals from the DISCOM generally take 15-30 days."
        },
        {
            question: "What happens during low-light conditions?",
            answer: "Sunvolt utilizes high-efficiency Bifacial panels that capture diffuse light. On-grid systems also balance demand via the grid, ensuring zero interruption."
        },
        {
            question: "Is there a recurring cost structure?",
            answer: "Solar is a zero-fuel technology. Beyond biannual module cleaning, there are no mandatory recurring costs for 25 years."
        }
    ];

    return (
        <div className="bg-gradient-to-br from-[#0B1120] via-[#0E1628] to-[#111827] min-h-screen">
            <HeroSection
                badge="Elite Residential Infrastructure"
                title="Your Home, Re-Engineered for Self-Reliance"
                subtitle="Transform your asset into a high-performance energy generator. Join the 5,000+ homeowners architecting a cleaner legacy."
                image="https://images.unsplash.com/photo-1611367540802-0a4481c4e7ad?q=80&w=1471&auto=format&fit=crop"
                primaryCTA={{ text: 'Explore Subsidy', link: '#subsidy' }}
                secondaryCTA={{ text: 'ROI Matrix', link: '/calculator' }}
            />

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <BenefitsSection
                    title="Financial & Environmental Impact"
                    subtitle="Elite Performance Metrics"
                    benefits={benefits}
                />

                <SolutionsSection
                    title="Smart Home Solutions"
                    subtitle="Select the energy framework that aligns with your household consumption profile."
                    solutions={solutions}
                />

                <div id="subsidy">
                    <SubsidySection />
                </div>

                <ProcessSection
                    title="The Deployment Roadmap"
                    steps={steps}
                />

                <FAQSection faqs={faqs} title="Residential Intel" />

                <CTASection
                    title="Start Your Solar Journey"
                    subtitle="Book a high-fidelity rooftop audit and receive your customized energy architecture report."
                    primaryCTA={{ text: 'Schedule Audit', link: '/contact' }}
                    image="https://images.unsplash.com/photo-1594398044299-59da39c0ddeb?q=80&w=1470&auto=format&fit=crop"
                />
            </motion.div>
        </div>
    );
};

export default Residential;
