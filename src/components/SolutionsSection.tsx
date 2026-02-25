import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface Solution {
    id: string;
    title: string;
    description: string;
    image: string;
}

interface SolutionsSectionProps {
    title: string;
    subtitle: string;
    solutions: Solution[];
}

const SolutionsSection = ({ title, subtitle, solutions }: SolutionsSectionProps) => {
    const navigate = useNavigate();

    const handleCardClick = (title: string) => {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('industrial') || lowerTitle.includes('plant') || lowerTitle.includes('commercial')) {
            navigate('/commercial');
        } else {
            // Stay in residential for On-Grid, Hybrid, Off-Grid
            navigate('/residential');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black text-white mb-6"
                    >
                        {title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto"
                    >
                        {subtitle}
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-10"
                >
                    {solutions.map((solution) => (
                        <motion.div
                            key={solution.id}
                            variants={cardVariants}
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(251, 191, 36, 0.2)" }}
                            onClick={() => handleCardClick(solution.title)}
                            className="group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl transition-all duration-300 border border-white/10"
                        >
                            <img
                                src={solution.image}
                                alt={solution.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Dark Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300"></div>

                            <div className="absolute bottom-0 left-0 right-0 p-8">
                                <h3 className="text-2xl font-black text-white mb-3">
                                    {solution.title.split(' ').map((word, i) => (
                                        <span key={i} className={i === solution.title.split(' ').length - 1 ? "text-amber-400" : ""}>
                                            {word}{' '}
                                        </span>
                                    ))}
                                </h3>
                                <p className="text-gray-300 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-3">
                                    {solution.description}
                                </p>
                                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
                                    <span>Explore System</span>
                                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default SolutionsSection;
