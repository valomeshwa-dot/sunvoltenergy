import { motion } from 'framer-motion';

interface Benefit {
    icon: string;
    title: string;
    description: string;
}

interface BenefitsSectionProps {
    title: string;
    subtitle?: string;
    benefits: Benefit[];
}

const BenefitsSection = ({ title, subtitle, benefits }: BenefitsSectionProps) => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-4"
                        >
                            {subtitle}
                        </motion.p>
                    )}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black text-white"
                    >
                        {title}
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            whileHover={{ y: -10 }}
                            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10 hover:border-amber-400/30 transition-all duration-300 group shadow-2xl"
                        >
                            <div className="w-16 h-16 bg-amber-400/10 rounded-2xl flex items-center justify-center mb-8 text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all duration-500 shadow-lg border border-amber-400/20">
                                <span className="material-symbols-outlined text-3xl font-black filled-icon">
                                    {benefit.icon}
                                </span>
                            </div>
                            <h3 className="text-2xl font-black text-white mb-4 group-hover:text-amber-400 transition-colors uppercase tracking-tight">
                                {benefit.title}
                            </h3>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {benefit.description}
                            </p>

                            {/* Decorative Line */}
                            <div className="w-12 h-1 bg-amber-400/30 mt-8 group-hover:w-full transition-all duration-500 rounded-full"></div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Glows */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-amber-400/5 blur-[120px] rounded-full"></div>
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 blur-[150px] rounded-full"></div>
        </section>
    );
};

export default BenefitsSection;
