import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from "@/lib/supabase";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        city: 'Mumbai',
        monthly_bill: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { data, error: insertError } = await supabase
            .from("leads")
            .insert([
                {
                    name: formData.name,
                    phone: formData.phone,
                    email: formData.email,
                    city: formData.city,
                    monthly_bill: formData.monthly_bill || '0'
                }
            ]);

        console.log("Insert result:", data, insertError);

        if (insertError) {
            setLoading(false);
            setError("Strategic link failure. Please re-initialize transmission.");
            return;
        }

        setLoading(false);
        setIsSubmitted(true);
    };

    return (
        <div className="bg-brand-dark min-h-screen pt-40 pb-32 relative overflow-hidden selection:bg-amber-400 selection:text-black">
            {/* Background Aesthetic */}
            <div className="absolute top-1/4 left-0 w-[800px] h-[800px] bg-blue-500/5 blur-[150px] rounded-full -translate-x-1/2"></div>
            <div className="absolute bottom-1/4 right-0 w-[800px] h-[800px] bg-amber-500/5 blur-[150px] rounded-full translate-x-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    {/* Left: Branding & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-6 block font-mono">Transmission Desk</span>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-[1.05]">
                            Let's Architect <br />Your <span className="text-amber-400 font-black">Energy.</span>
                        </h1>
                        <p className="text-xl text-gray-400 mb-16 leading-relaxed max-w-lg font-medium">
                            Ready to transform your asset? Contact our engineering desk for a high-fidelity solar consultation and feasibility report.
                        </p>

                        <div className="space-y-10">
                            {[
                                { icon: 'alternate_email', title: 'Communications', value: 'hello@sunvolt.energy', sub: '24/7 Response Node' },
                                { icon: 'call', title: 'Direct Line', value: '+91 1800-SUN-VOLT', sub: 'Mon-Sat, 9AM-8PM IST' },
                                { icon: 'location_on', title: 'Global HQ', value: 'Solar Square, Sector 44', sub: 'Gurugram, NCR, Bharat' }
                            ].map((info, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    className="flex gap-8 group"
                                >
                                    <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#0E1628] border border-white/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all duration-500 shadow-xl group-hover:shadow-[0_0_30px_rgba(251,191,36,0.2)]">
                                        <span className="material-symbols-outlined text-3xl font-black">{info.icon}</span>
                                    </div>
                                    <div>
                                        <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2 font-mono">{info.title}</div>
                                        <div className="text-2xl font-black text-white mb-1 group-hover:text-amber-400 transition-colors tracking-tight">{info.value}</div>
                                        <div className="text-gray-400 font-medium text-sm italic opacity-70">{info.sub}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Premium Form Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="bg-[#0E1628] p-10 md:p-14 rounded-[3.5rem] border border-white/5 shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative overflow-hidden backdrop-blur-3xl">
                            {/* Inner Glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/5 blur-[80px] rounded-full"></div>

                            <AnimatePresence mode="wait">
                                {!isSubmitted ? (
                                    <motion.form
                                        key="contact-form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-8 relative z-10"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div>
                                                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4 font-mono">Full Identity</label>
                                                <input
                                                    type="text"
                                                    required
                                                    className="w-full bg-[#111827] border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-amber-400/50 transition-all font-medium border-l-4 border-l-transparent focus:border-l-amber-400"
                                                    placeholder="Enter your name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4 font-mono">Email Node</label>
                                                <input
                                                    type="email"
                                                    required
                                                    className="w-full bg-[#111827] border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-amber-400/50 transition-all font-medium border-l-4 border-l-transparent focus:border-l-amber-400"
                                                    placeholder="name@domain.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div>
                                                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4 font-mono">Comms Terminal</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    className="w-full bg-[#111827] border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-amber-400/50 transition-all font-medium border-l-4 border-l-transparent focus:border-l-amber-400"
                                                    placeholder="+91 0000 0000 00"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4 font-mono">Regional Node</label>
                                                <select
                                                    className="w-full bg-[#111827] border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-amber-400/50 transition-all font-medium appearance-none cursor-pointer border-l-4 border-l-transparent focus:border-l-amber-400"
                                                    value={formData.city}
                                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                >
                                                    <option>Mumbai</option>
                                                    <option>Delhi</option>
                                                    <option>Bangalore</option>
                                                    <option>Chennai</option>
                                                    <option>Hyderabad</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4 font-mono">Monthly Utility Load (₹)</label>
                                            <input
                                                type="number"
                                                required
                                                className="w-full bg-[#111827] border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-amber-400/50 transition-all font-medium border-l-4 border-l-transparent focus:border-l-amber-400"
                                                placeholder="Enter average monthly bill"
                                                value={formData.monthly_bill}
                                                onChange={(e) => setFormData({ ...formData, monthly_bill: e.target.value })}
                                            />
                                        </div>

                                        {error && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="p-4 bg-red-400/10 border border-red-400/20 rounded-xl text-red-400 text-sm font-bold text-center"
                                            >
                                                {error}
                                            </motion.div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className={`w-full py-6 bg-gradient-to-r from-amber-400 to-yellow-600 text-black font-black text-lg rounded-[2rem] flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_20px_40px_rgba(251,191,36,0.3)] uppercase tracking-[0.2em] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            <span>{loading ? 'Initializing...' : 'Initialize Link'}</span>
                                            <span className="material-symbols-outlined font-black">{loading ? 'sync' : 'bolt'}</span>
                                        </button>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-16"
                                    >
                                        <div className="w-28 h-28 bg-amber-400 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-[0_15px_40px_rgba(251,191,36,0.4)] animate-pulse">
                                            <span className="material-symbols-outlined text-6xl text-black font-black">satellite_alt</span>
                                        </div>
                                        <h2 className="text-4xl font-black text-white mb-6 tracking-tighter uppercase whitespace-pre-line">Signal {'\n'} Synchronized</h2>
                                        <p className="text-xl text-gray-400 mb-12 leading-relaxed font-medium">
                                            Our engineering desk has received your transmission. A technical lead will establish contact within 120 minutes.
                                        </p>
                                        <button
                                            onClick={() => setIsSubmitted(false)}
                                            className="text-amber-400 font-black uppercase tracking-[0.4em] text-[10px] hover:text-white transition-colors flex items-center gap-2 mx-auto font-mono"
                                        >
                                            <span className="material-symbols-outlined text-sm">refresh</span>
                                            Transmit New Sequence
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
