import { motion } from 'framer-motion';

interface Step {
    title: string;
    description: string;
    icon: string;
}

interface ProcessSectionProps {
    steps: Step[];
    title: string;
}

const ProcessSection = ({ steps, title }: ProcessSectionProps) => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white">{title}</h2>
                </motion.div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="relative">
                                    {/* Icon Container */}
                                    <div className="w-24 h-24 rounded-full flex items-center justify-center bg-[#0E1628] border border-white/10 shadow-[0_0_40px_rgba(251,191,36,0.15)] group-hover:shadow-[0_0_50px_rgba(251,191,36,0.35)] group-hover:border-amber-400/30 transition-all duration-500">
                                        <span className="material-symbols-outlined text-4xl text-amber-400 filled-icon">
                                            {step.icon}
                                        </span>
                                    </div>

                                    {/* Step Number Badge */}
                                    <div className="absolute -top-1 -right-1 bg-amber-400 text-black w-8 h-8 rounded-full flex items-center justify-center font-black text-sm shadow-xl">
                                        {index + 1}
                                    </div>

                                    {/* Pulse Effect */}
                                    <div className="absolute inset-0 rounded-full bg-amber-400/5 animate-pulse -z-10 scale-125"></div>
                                </div>

                                <h3 className="mt-8 text-xl font-bold text-white group-hover:text-amber-400 transition-colors uppercase tracking-tight">
                                    {step.title}
                                </h3>
                                <p className="mt-4 text-gray-400 text-base leading-relaxed max-w-[240px]">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
