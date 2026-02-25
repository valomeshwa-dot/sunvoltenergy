import { motion } from 'framer-motion';

const StatsGrid = ({ stats }: { stats: any[] }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
            {stats.map((stat, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -12, scale: 1.02 }}
                    className="glass-card p-10 group relative overflow-hidden border-white/5 shadow-2xl transition-all duration-500"
                >
                    {/* Interactive Gradient Glow */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-400/10 blur-[80px] group-hover:bg-amber-400/20 transition-all duration-700 rounded-full" />

                    <div className="relative z-10">
                        <div className="w-14 h-14 bg-amber-400/10 rounded-2xl flex items-center justify-center mb-8 text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all duration-500">
                            <span className="material-symbols-outlined text-3xl filled-icon">{stat.icon}</span>
                        </div>
                        <h3 className="text-5xl font-black text-white mb-3 tracking-tighter group-hover:text-amber-400 transition-colors duration-300">
                            {stat.value}
                        </h3>
                        <div className="space-y-1">
                            <p className="text-white font-black text-xs uppercase tracking-widest">{stat.label}</p>
                            <p className="text-gray-500 text-xs font-bold uppercase tracking-tight group-hover:text-gray-400 transition-colors">{stat.sublabel}</p>
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </motion.div>
            ))}
        </div>
    );
};

export default StatsGrid;
