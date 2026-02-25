import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from "@/lib/supabase";
import { Calendar, Clock, Share2, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Post {
    id: string;
    title: string;
    slug: string;
    content: string;
    cover_image: string;
    created_at: string;
}

const BlogPost = () => {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            const { data, error } = await supabase
                .from('blog_posts')
                .select('*')
                .eq('slug', slug)
                .single();

            if (error) console.error(error);
            else setPost(data);
            setLoading(false);
        };

        fetchPost();
    }, [slug]);

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-brand-dark">
            <div className="w-12 h-12 border-4 border-amber-400/30 border-t-amber-400 rounded-full animate-spin"></div>
        </div>
    );

    if (!post) return (
        <div className="bg-brand-dark min-h-screen flex flex-col items-center justify-center p-6 text-center">
            <h1 className="text-5xl font-black text-white mb-8 tracking-tighter">Transmission Lost</h1>
            <p className="text-gray-400 mb-12 text-xl">The requested data fragment could not be retrieved from our servers.</p>
            <Link to="/blog" className="px-10 py-4 bg-amber-400 text-black font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all text-sm shadow-2xl">
                Re-establish Link
            </Link>
        </div>
    );

    return (
        <article className="bg-brand-dark min-h-screen pt-40 pb-32 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-amber-500/5 blur-[200px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-12"
                >
                    <Link to="/blog" className="inline-flex items-center gap-3 text-amber-400/60 hover:text-amber-400 transition-all font-black uppercase tracking-[0.2em] text-xs group">
                        <ArrowLeft size={16} className="group-hover:translate-x-[-4px] transition-transform" />
                        Back to Insights
                    </Link>
                </motion.div>

                <div className="space-y-10 mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap items-center gap-4"
                    >
                        <span className="px-5 py-1.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                            Infrastructure
                        </span>
                        <div className="h-1 w-1 rounded-full bg-white/20"></div>
                        <span className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">8 MIN READ</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-7xl font-black text-white leading-[1.05] tracking-tighter"
                    >
                        {post.title}
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col md:flex-row md:items-center justify-between border-y border-white/5 py-10 gap-8"
                    >
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-3xl bg-amber-400/10 border-2 border-amber-400/20 p-1 group hover:border-amber-400 transition-all duration-500">
                                <img
                                    className="w-full h-full object-cover rounded-2xl"
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1288&auto=format&fit=crop"
                                    alt="Elena Sunvolt"
                                />
                            </div>
                            <div>
                                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Lead Analyst</p>
                                <p className="text-xl font-black text-white tracking-tight">Elena Sunvolt</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-10">
                            <div className="flex items-center gap-3">
                                <Calendar size={18} className="text-amber-400" />
                                <span className="text-gray-400 text-sm font-black uppercase tracking-widest">{new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                            <button className="flex items-center gap-3 text-white hover:text-amber-400 transition-colors group">
                                <Share2 size={18} className="group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-black uppercase tracking-widest">Share Intel</span>
                            </button>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="relative h-[500px] w-full rounded-[3.5rem] overflow-hidden mb-24 shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10"
                >
                    <img
                        src={post.cover_image || 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&auto=format&fit=crop'}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        alt={post.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent"></div>
                </motion.div>

                <div className="prose prose-invert prose-amber max-w-none mb-32">
                    <div
                        className="text-gray-300 text-xl leading-[1.8] font-medium space-y-10 selection:bg-amber-400 selection:text-black"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 p-12 md:p-20 rounded-[4rem] bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-3xl border border-white/10 text-center relative overflow-hidden group shadow-3xl"
                >
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-400/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>

                    <div className="relative z-10">
                        <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-8 block">Interactive Tools</span>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">Measure Your <br /> Energy Potential</h2>
                        <p className="text-xl text-gray-400 mb-14 max-w-2xl mx-auto leading-relaxed">
                            Combine these insights with our high-fidelity ROI calculator to visualize your transition to decentralized solar power.
                        </p>
                        <Link to="/calculator" className="bg-amber-400 hover:bg-white hover:scale-105 text-black font-black py-5 px-14 rounded-2xl transition-all duration-300 inline-flex items-center gap-3 shadow-[0_20px_40px_rgba(251,191,36,0.3)] group uppercase tracking-widest text-sm">
                            Initialize Calculator
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </article>
    );
};

export default BlogPost;
