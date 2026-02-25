import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            if (isLogin) {
                const { error: signInError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (signInError) throw signInError;
                navigate('/admin');
            } else {
                const { error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (signUpError) throw signUpError;
                setSuccess('Registration successful. Please check your email for the confirmation link.');
            }
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#0B1120] min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Aesthetics */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 md:p-14 shadow-2xl relative z-10"
            >
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-6 text-black shadow-lg">
                        <span className="material-symbols-outlined text-3xl font-black">
                            {isLogin ? 'lock' : 'person_add'}
                        </span>
                    </div>
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">
                        {isLogin ? 'Terminal Access' : 'Create Identity'}
                    </h2>
                    <p className="text-gray-400 text-sm font-medium">
                        {isLogin ? 'Enter credentials to access secure systems' : 'Initialize a new operator account'}
                    </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-6">
                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-xs font-bold uppercase tracking-widest text-center"
                            >
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-2xl text-xs font-bold uppercase tracking-widest text-center"
                            >
                                {success}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="space-y-4">
                        <div className="relative group">
                            <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-500 group-focus-within:text-amber-400 transition-colors">
                                alternate_email
                            </span>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Operator Email"
                                className="w-full bg-[#111827] border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-gray-600 focus:border-amber-400/50 outline-none transition-all font-bold"
                            />
                        </div>

                        <div className="relative group">
                            <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-500 group-focus-within:text-amber-400 transition-colors">
                                lock
                            </span>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Security Key"
                                className="w-full bg-[#111827] border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-gray-600 focus:border-amber-400/50 outline-none transition-all font-bold"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-5 bg-gradient-to-r from-amber-400 to-yellow-600 text-black font-black text-sm rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_15px_30px_rgba(251,191,36,0.2)] uppercase tracking-[0.2em] disabled:opacity-50"
                    >
                        <span>{loading ? 'Processing...' : isLogin ? 'Access System' : 'Deploy Identity'}</span>
                        <span className={`material-symbols-outlined font-black ${loading ? 'animate-spin' : ''}`}>
                            {loading ? 'sync' : isLogin ? 'bolt' : 'rocket_launch'}
                        </span>
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <button
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError(null);
                            setSuccess(null);
                        }}
                        className="text-gray-400 hover:text-amber-400 text-xs font-black uppercase tracking-widest transition-colors"
                    >
                        {isLogin ? "Need a new identity? Initialize" : "Existing Operator? Log In"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
