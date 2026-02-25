import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';

const Admin = () => {
    const [leads, setLeads] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeads = async () => {
            const { data, error } = await supabase
                .from('leads')
                .select('*')
                .order('created_at', { ascending: false });

            if (!error) setLeads(data);
            setLoading(false);
        };
        fetchLeads();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = '/auth';
    };

    return (
        <div className="bg-[#0B1120] min-h-screen pt-32 pb-20 p-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Command <span className="text-amber-400">Center</span></h1>
                    <button
                        onClick={handleLogout}
                        className="px-6 py-2 bg-white/5 border border-white/10 text-white rounded-full hover:bg-red-500/20 hover:border-red-500/30 transition-all font-bold text-sm"
                    >
                        Sign Out
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {leads.length === 0 ? (
                            <div className="text-center py-20 bg-white/5 rounded-[2rem] border border-white/5">
                                <p className="text-gray-500 font-bold uppercase tracking-widest">No intelligence gathered yet.</p>
                            </div>
                        ) : (
                            leads.map((lead) => (
                                <motion.div
                                    key={lead.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white/5 border border-white/10 p-8 rounded-[2rem] flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                                >
                                    <div>
                                        <h3 className="text-xl font-black text-white mb-2">{lead.name}</h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-400 font-medium">
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">mail</span>{lead.email}</span>
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">call</span>{lead.phone}</span>
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span>{lead.city}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-amber-400 font-black text-lg mb-1">₹{parseInt(lead.monthly_bill).toLocaleString()}</div>
                                        <div className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Monthly Load</div>
                                        <div className="text-[10px] text-gray-400 mt-2 font-mono">
                                            {new Date(lead.created_at).toLocaleString()}
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin;
