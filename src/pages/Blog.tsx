import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from "@/lib/supabase";
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Post {
    id: string;
    title: string;
    slug: string;
    content: string;
    cover_image: string;
    created_at: string;
    category: string;
}

const Blog = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            const { data, error } = await supabase
                .from('blog_posts')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) console.error(error);
            else setPosts(data || []);
            setLoading(false);
        };

        fetchPosts();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-brand-dark">
            <div className="w-12 h-12 border-4 border-amber-400/30 border-t-amber-400 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="bg-brand-dark min-h-screen pt-40 pb-32 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 blur-[200px] rounded-full -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row justify-between items-end gap-10 mb-24 max-w-6xl mx-auto"
                >
                    <div className="max-w-2xl">
                        <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-6 block">Sunvolt Insights</span>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">Energy <span className="text-amber-400">Intelligence.</span></h1>
                        <p className="text-xl text-gray-400 leading-relaxed">
                            Deep dives into photonics, grid architecture, and the future of decentralized power in India.
                        </p>
                    </div>
                    <div className="flex gap-4 p-2 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                        {['All Articles', 'Technical', 'Finance'].map((cat, i) => (
                            <button
                                key={cat}
                                className={`px-6 py-2.5 rounded-xl text-sm font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-amber-400 text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                    {posts.length > 0 ? posts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link
                                to={`/blog/${post.slug}`}
                                className="group block h-full bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-amber-400/30 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={post.cover_image || 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&auto=format&fit=crop'}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-6 left-6 px-4 py-1.5 bg-amber-400 text-black text-[10px] font-black uppercase tracking-widest rounded-full shadow-xl">
                                        Renewable Tech
                                    </div>
                                    <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors duration-500"></div>
                                </div>
                                <div className="p-10">
                                    <div className="flex items-center gap-6 mb-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                        <span className="flex items-center gap-2 group-hover:text-amber-400 transition-colors">
                                            <Calendar size={14} />
                                            {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <Clock size={14} />
                                            6 MIN READ
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-black text-white leading-tight mb-8 group-hover:text-amber-400 transition-colors duration-300 line-clamp-3 tracking-tighter">
                                        {post.title}
                                    </h3>
                                    <div className="flex items-center gap-2 text-amber-400 font-black text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500 text-right">
                                        Read Full Analysis <ArrowRight size={14} />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    )) : (
                        <div className="col-span-full py-32 text-center">
                            <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/10">
                                <span className="material-symbols-outlined text-4xl text-gray-600">article</span>
                            </div>
                            <h3 className="text-2xl font-black text-gray-500">No Articles Found</h3>
                            <p className="text-gray-600">Our engineering desk is currently drafting new insights.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Blog;
