import HeroSection from '../components/HeroSection';
import StatsGrid from '../components/StatsGrid';
import BenefitsSection from '../components/BenefitsSection';
import SolutionsSection from '../components/SolutionsSection';
import CTASection from '../components/CTASection';
import { motion } from 'framer-motion';

const Commercial = () => {
    const stats = [
        { value: '40%', label: 'Tax Rebate', sublabel: 'Accelerated Depreciation', icon: 'account_balance' },
        { value: 'Zero', label: 'Tariff Risk', sublabel: 'Locked-in Power Costs', icon: 'security' },
        { value: 'Capital', label: 'Asset', sublabel: 'Convert OPEX to Wealth', icon: 'apartment' },
        { value: 'ESG', label: 'Ready', sublabel: 'Carbon Compliance', icon: 'eco' },
    ];

    const benefits = [
        {
            icon: 'trending_down',
            title: 'Drastic OPEX Reduction',
            description: 'Significantly lower your operational expenses by reducing one of the highest core costs: industrial power.'
        },
        {
            icon: 'speed',
            title: 'Hyper-Accelerated ROI',
            description: 'With higher commercial tariffs, Sunvolt architectures typically achieve full payback in 28-36 months.'
        },
        {
            icon: 'workspace_premium',
            title: 'ESG Global Standards',
            description: 'Demonstrate your carbon commitment and attract elite institutional investors with verifiable green output.'
        }
    ];

    const solutions = [
        {
            id: 'industrial',
            title: 'Industrial Plants',
            description: 'MW-scale high-voltage architectures optimized for 24/7 heavy manufacturing requirements.',
            image: 'https://images.unsplash.com/photo-1594818379496-da1e345b0ded?q=80&w=1287&auto=format&fit=crop'
        },
        {
            id: 'offices',
            title: 'Corporate HQ',
            description: 'Premium glass-integrated solar carports and rooftop arrays for IT parks and elite office clusters.',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1470&auto=format&fit=crop'
        },
        {
            id: 'retail',
            title: 'Retail Ecosystems',
            description: 'Intelligent energy management for the complex cooling and high-lumen requirements of modern commercial hubs.',
            image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?q=80&w=1470&auto=format&fit=crop'
        }
    ];

    return (
        <div className="bg-brand-dark min-h-screen">
            <HeroSection
                badge="Industrial-Grade Solar Architecture"
                title="Transform High Energy Costs Into Clean Assets"
                subtitle="Scale your industrial operations with the next-generation of sustainable infrastructure. Engineered for maximum yield and institutional-grade ROI."
                image="https://images.unsplash.com/photo-1548613053-2200fd613e09?q=80&w=1287&auto=format&fit=crop"
                primaryCTA={{ text: 'Technical Audit', link: '/contact' }}
                secondaryCTA={{ text: 'Specifications', link: '#specs' }}
            />

            <div className="container mx-auto px-6 mt-16 lg:mt-20 relative z-20">
                <StatsGrid stats={stats} />
            </div>

            <div className="mt-16 lg:mt-20">
                <BenefitsSection
                    title="Precision Industrial Solutions"
                    subtitle="High-Yield Engineering"
                    benefits={benefits}
                />
            </div>

            <div className="mt-16 lg:mt-20">
                <SolutionsSection
                    title="Industrial Architectures"
                    subtitle="Optimized power generation frameworks for heavy-duty commercial deployment."
                    solutions={solutions}
                />
            </div>

            {/* Technical Specifications Section */}
            <section id="specs" className="py-40 relative overflow-hidden bg-brand-dark">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-24 max-w-3xl mx-auto"
                    >
                        <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-6 block">Build Standards</span>
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 tracking-tighter">Industrial Specifications</h2>
                        <p className="text-xl text-gray-400">We utilize Tier-1 Silicon and military-grade structural steel for permanent mission-critical performance.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[
                            { title: 'Modules', value: 'Bifacial Mono-PERC (580Wp+)', desc: 'High-yield modules with double-sided photon capture.' },
                            { title: 'Inverters', value: 'Alpha-Series String Inverters', desc: '98.9% efficiency with cloud-integrated SCADA.' },
                            { title: 'Structure', value: 'High-Tensile Galvanized Steel', desc: 'Dynamic stability even in 180km/ph wind zones.' },
                            { title: 'Safety', value: 'String-Level Shutdown', desc: 'Full compliance with international fire safety protocols.' },
                            { title: 'Monitoring', value: 'Real-time SCADA + AI', desc: 'Predictive analytics for sub-millisecond incident response.' },
                            { title: 'Protection', value: 'Ultra-Fast Surge Shielding', desc: 'Military-grade lightning and power surge isolation.' }
                        ].map((spec, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-card p-10 bg-white/[0.03] border-l-4 border-l-amber-400 group hover:bg-white/[0.06] transition-all duration-500"
                            >
                                <div className="text-amber-400 font-black text-xs uppercase mb-4 tracking-[0.2em]">{spec.title}</div>
                                <div className="text-2xl font-black text-white mb-4 group-hover:text-amber-400 transition-colors uppercase tracking-tight">{spec.value}</div>
                                <p className="text-gray-400 text-base leading-relaxed">{spec.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                title="Request a Technical Feasibility"
                subtitle="Our industrial analysts will provide a detailed 25-year ROI matrix and engineering blueprint for your facility."
                primaryCTA={{ text: 'Consult Experts', link: '/contact' }}
                image="https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=1282&auto=format&fit=crop"
            />
        </div>
    );
};

export default Commercial;
