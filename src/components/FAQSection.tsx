import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQ {
    question: string;
    answer: string;
}

interface FAQSectionProps {
    faqs: FAQ[];
    title?: string;
}

const FAQSection = ({ faqs, title = "Common Questions" }: FAQSectionProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-32 relative overflow-hidden bg-brand-dark">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-6 block">Knowledge Base</span>
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">{title}</h2>
                </motion.div>

                <div className="grid grid-cols-1 gap-6 relative z-10">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group rounded-[2rem] transition-all duration-500 overflow-hidden ${openIndex === index
                                    ? 'bg-white/[0.05] border-amber-400/40 ring-1 ring-amber-400/20'
                                    : 'bg-white/[0.02] border border-white/5 hover:border-white/20'
                                }`}
                        >
                            <button
                                className="w-full p-8 md:p-10 text-left flex justify-between items-center gap-6"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className={`text-xl md:text-2xl font-black tracking-tight transition-colors duration-300 ${openIndex === index ? 'text-amber-400' : 'text-white'}`}>
                                    {faq.question}
                                </span>
                                <div className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500 ${openIndex === index ? 'bg-amber-400 text-black border-amber-400 rotate-180' : 'group-hover:border-amber-400 group-hover:text-amber-400'}`}>
                                    <span className="material-symbols-outlined text-2xl font-black">
                                        expand_more
                                    </span>
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <div className="px-8 md:px-10 pb-10">
                                            <div className="h-px bg-gradient-to-r from-amber-400/40 to-transparent w-32 mb-8"></div>
                                            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-4xl font-medium">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Decorative Side Glow */}
                <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-400/5 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400/5 blur-[120px] rounded-full pointer-events-none"></div>
            </div>
        </section>
    );
};

export default FAQSection;
