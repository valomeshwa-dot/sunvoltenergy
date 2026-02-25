import { motion } from 'framer-motion';

interface CTASectionProps {
    title: string;
    subtitle: string;
    primaryCTA: { text: string; link: string };
    secondaryCTA?: { text: string; link: string };
    image?: string;
}

const CTASection = ({ title, subtitle, primaryCTA, secondaryCTA, image }: CTASectionProps) => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tighter">
                            {title}
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed">
                            {subtitle}
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <a
                                href={primaryCTA.link}
                                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black px-10 py-4 rounded-full text-lg shadow-[0_10px_20px_rgba(251,191,36,0.3)] hover:scale-105 transition-all duration-300 flex items-center gap-3 uppercase tracking-widest text-sm"
                            >
                                <span>{primaryCTA.text}</span>
                                <span className="material-symbols-outlined font-black">arrow_forward</span>
                            </a>
                            {secondaryCTA && (
                                <a
                                    href={secondaryCTA.link}
                                    className="border border-white/20 text-white font-black px-10 py-4 rounded-full text-lg hover:bg-white/10 transition-all duration-300 uppercase tracking-widest text-sm"
                                >
                                    {secondaryCTA.text}
                                </a>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Visual */}
                    {image && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 50 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="relative"
                        >
                            {/* Glow Background */}
                            <div className="absolute inset-0 bg-amber-400/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>

                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="relative rounded-[3rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.4)] border border-white/10 group"
                            >
                                <img
                                    src={image}
                                    alt="Solar Legacy"
                                    className="w-full h-auto object-cover aspect-[4/3] transform group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                                <div className="absolute bottom-8 left-8 right-8 p-6 glass-card border-amber-400/20 backdrop-blur-xl rounded-2xl">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center text-black">
                                            <span className="material-symbols-outlined font-black">verified</span>
                                        </div>
                                        <div>
                                            <div className="text-white font-black text-sm uppercase tracking-widest">Premium Quality</div>
                                            <div className="text-amber-400 text-xs font-bold uppercase tracking-widest leading-tight">ISI Certified Installation</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CTASection;
