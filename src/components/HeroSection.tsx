import { motion } from 'framer-motion';

interface HeroSectionProps {
    badge?: string;
    title: string;
    subtitle: string;
    image: string;
    primaryCTA?: { text: string; link: string };
    secondaryCTA?: { text: string; link: string };
}

const HeroSection = ({ badge, title, subtitle, image, primaryCTA, secondaryCTA }: HeroSectionProps) => {
    return (
        <section className="relative py-20 lg:py-24 overflow-hidden bg-brand-dark">
            {/* Background Blur Elements */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full z-0"></div>
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full z-0"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {badge && (
                            <motion.span
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider uppercase text-amber-400 border border-amber-400/30 rounded-full bg-amber-400/10 backdrop-blur-md"
                            >
                                {badge}
                            </motion.span>
                        )}

                        <div className="max-w-4xl">
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-black leading-[1.05] tracking-tight mb-8 text-white"
                            >
                                {title.split(' ').map((word, i) => (
                                    <span key={i} className={i === title.split(' ').length - 1 ? 'text-amber-400' : ''}>
                                        {word}{' '}
                                    </span>
                                ))}
                            </motion.h1>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed"
                        >
                            {subtitle}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="mt-10 lg:mt-12 mb-16 lg:mb-20 flex flex-col sm:flex-row gap-4 sm:gap-6"
                        >
                            {primaryCTA && (
                                <a href={primaryCTA.link} className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold px-8 py-4 rounded-full text-lg hover:scale-105 transition-transform duration-300 shadow-xl text-center">
                                    {primaryCTA.text}
                                </a>
                            )}
                            {secondaryCTA && (
                                <a href={secondaryCTA.link} className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-colors duration-300 text-center">
                                    {secondaryCTA.text}
                                </a>
                            )}
                        </motion.div>
                    </motion.div>

                    {/* Right: Visual Element */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        {/* Floating Animation Wrapper */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group"
                        >
                            <img
                                src={image}
                                alt="Sunvolt Solar"
                                className="w-full h-auto object-cover aspect-[4/3] transform group-hover:scale-110 transition-transform duration-700"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                            {/* Floating Micro-Card */}
                            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-amber-400 rounded-lg flex items-center justify-center text-black">
                                            <span className="material-symbols-outlined filled-icon">bolt</span>
                                        </div>
                                        <div>
                                            <div className="text-white font-bold text-sm">Real-time Generation</div>
                                            <div className="text-amber-400 text-xs font-bold">5.8 kW Peak</div>
                                        </div>
                                    </div>
                                    <div className="text-white font-black text-xl">98% Efficiency</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Background Glow Behind Image */}
                        <div className="absolute -inset-4 bg-amber-500/20 blur-[100px] rounded-full z-0"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
