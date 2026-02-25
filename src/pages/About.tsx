import HeroSection from '../components/HeroSection';
import BenefitsSection from '../components/BenefitsSection';
import CTASection from '../components/CTASection';
import { motion } from 'framer-motion';

const About = () => {
    const values = [
        {
            icon: 'military_tech',
            title: 'Precision Engineering',
            description: 'We believe in data-driven installations. Every rooftop is mapped with 3D precision before a single panel is placed.'
        },
        {
            icon: 'verified',
            title: 'Decades of Service',
            description: 'Solar is a 25-year relationship. Our dedicated support team ensures your system generates peak power every day.'
        },
        {
            icon: 'science',
            title: 'Future Intelligence',
            description: 'We only use next-generation components that are ready for the upcoming smart-grid and AI evolution.'
        }
    ];

    const timeline = [
        { year: '2018', title: 'The Genesis', desc: 'Started with 3 engineers and a mission to make solar accessible across India.' },
        { year: '2020', title: '1MW Milestone', desc: 'Completed our first major industrial project and hit 1MW total installed capacity.' },
        { year: '2022', title: 'Tech Integration', desc: 'Launched our AI-driven remote monitoring platform for all customers.' },
        { year: '2024', title: 'Present Day', desc: 'Serving 5000+ happy homes and businesses with 50MW+ total footprint.' }
    ];

    return (
        <div className="bg-brand-dark min-h-screen selection:bg-amber-400 selection:text-black">
            <HeroSection
                badge="The Sunvolt Intelligence"
                title="Sculpting the Future of Distributed Power"
                subtitle="Born out of a passion for high-yield engineering, Sunvolt is more than a solar company—we are architects of energy independence."
                image="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=1470&auto=format&fit=crop"
                primaryCTA={{ text: 'Our Mission', link: '#mission' }}
                secondaryCTA={{ text: 'Engineering Specs', link: '/commercial' }}
            />

            {/* Mission & Vision Section */}
            <section id="mission" className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-8 block font-mono">Mission Statement</span>
                            <h2 className="text-4xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-[1.1]">
                                Empowering Humans <br /><span className="text-amber-400">Through Photons.</span>
                            </h2>
                            <p className="text-xl text-gray-400 leading-relaxed mb-12 max-w-xl font-medium">
                                At Sunvolt, we believe the sun belongs to everyone. Our mission is to democratize energy by providing high-performance, aesthetically pleasing solar architectures that insulate your wealth from grid instability.
                            </p>
                            <div className="flex gap-16">
                                <div>
                                    <div className="text-5xl font-black text-white mb-2 tracking-tighter">50MW+</div>
                                    <div className="text-amber-400 text-[10px] font-black uppercase tracking-[0.3em]">Total Capacity</div>
                                </div>
                                <div>
                                    <div className="text-5xl font-black text-white mb-2 tracking-tighter">98%</div>
                                    <div className="text-amber-400 text-[10px] font-black uppercase tracking-[0.3em]">Grid Stability</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 50 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="relative group"
                        >
                            <div className="absolute -inset-10 bg-amber-400/5 blur-[120px] rounded-full"></div>
                            <div className="relative rounded-[3.5rem] overflow-hidden border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
                                <img
                                    src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1374&auto=format&fit=crop"
                                    alt="Solar Vision"
                                    className="w-full h-auto object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <div className="mt-16 lg:mt-20">
                <BenefitsSection
                    title="The Sunvolt Protocol"
                    subtitle="Engineering Standards"
                    benefits={values}
                />
            </div>

            {/* Timeline Section */}
            <section className="py-24 relative overflow-hidden bg-brand-dark">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-32"
                    >
                        <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-6 block font-mono">Track Record</span>
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">Evolutionary Timeline</h2>
                    </motion.div>

                    <div className="max-w-5xl mx-auto relative">
                        {/* Vertical Line */}
                        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-amber-400/20 to-transparent"></div>

                        <div className="space-y-32">
                            {timeline.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: i * 0.1 }}
                                    className={`flex items-center justify-center gap-10 md:gap-24 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                                >
                                    <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                        <div className="text-5xl font-black text-amber-400/20 mb-4 font-mono">{item.year}</div>
                                        <h3 className="text-2xl font-black text-white mb-6 tracking-tight uppercase group-hover:text-amber-400 transition-colors">{item.title}</h3>
                                        <p className="text-lg text-gray-400 leading-relaxed font-medium">{item.desc}</p>
                                    </div>

                                    <div className="relative z-10 w-6 h-6 rounded-full bg-brand-dark border-4 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.5)] scale-125"></div>

                                    <div className="flex-1 hidden md:block"></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CTASection
                title="Initialize Your Energy Transition"
                subtitle="Join the 5,000+ families and businesses architecting a cleaner, decentralized energy legacy."
                primaryCTA={{ text: 'Schedule Consultation', link: '/contact' }}
                image="https://images.unsplash.com/photo-1594398044299-59da39c0ddeb?q=80&w=1470&auto=format&fit=crop"
            />
        </div>
    );
};

export default About;
