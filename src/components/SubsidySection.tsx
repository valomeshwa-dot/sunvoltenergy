import { motion } from 'framer-motion';

const SubsidySection = () => {
    const steps = [
        { icon: 'edit_note', title: 'Register', desc: 'Sign up on the National Portal with your consumer details.' },
        { icon: 'engineering', title: 'Assessment', desc: 'DISCOM will inspect and approve technical feasibility.' },
        { icon: 'solar_power', title: 'Install', desc: 'Expert setup by Sunvolt certified technicians.' },
        { icon: 'payments', title: 'Subsidy', desc: 'Direct Benefit Transfer (DBT) to your account.' }
    ];

    return (
        <section className="py-32 relative overflow-hidden bg-brand-dark">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-3xl border border-white/10 rounded-[4rem] p-10 md:p-24 relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.4)]"
                >
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-full bg-gradient-to-r from-amber-400/20 to-transparent"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="inline-flex items-center gap-4 mb-10"
                            >
                                <div className="px-5 py-2 bg-amber-400 text-black text-xs font-black uppercase tracking-[0.2em] rounded-full shadow-[0_5px_15px_rgba(251,191,36,0.3)]">
                                    Official Scheme 2024
                                </div>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tighter"
                            >
                                PM Surya Ghar: <br /> <span className="text-amber-400">Save ₹78,000+</span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-gray-300 mb-14 leading-relaxed max-w-lg"
                            >
                                Start your journey with the central government's Muft Bijli Yojana. Expert guidance from registration to DBT.
                            </motion.p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {steps.map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + (i * 0.1) }}
                                        className="flex gap-6 items-start group"
                                    >
                                        <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all duration-500 shadow-xl overflow-hidden relative">
                                            <span className="material-symbols-outlined text-2xl filled-icon relative z-10">{step.icon}</span>
                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                        </div>
                                        <div>
                                            <h4 className="text-white font-black mb-2 text-lg group-hover:text-amber-400 transition-colors uppercase tracking-wide">{step.title}</h4>
                                            <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">{step.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 30 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative group"
                        >
                            <div className="absolute -inset-4 bg-amber-400/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl bg-brand-dark transform group-hover:scale-[1.02] transition-transform duration-700">
                                <img
                                    src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1470&auto=format&fit=crop"
                                    alt="Solar Installation"
                                    className="w-full h-full object-cover aspect-[4/5] opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent"></div>

                                {/* Floating Micro-Stats */}
                                <div className="absolute bottom-10 left-10 right-10 p-8 glass-card border-amber-400/20 backdrop-blur-2xl">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <div className="text-amber-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Subsidy Cap</div>
                                            <div className="text-white text-4xl font-black tracking-tighter">₹78,000</div>
                                        </div>
                                        <div className="w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center text-black shadow-2xl animate-pulse">
                                            <span className="material-symbols-outlined text-3xl font-black">verified</span>
                                        </div>
                                    </div>
                                    <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                                        <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                                        <span className="text-gray-300 text-sm font-bold uppercase tracking-widest">Enrollment Active</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SubsidySection;
