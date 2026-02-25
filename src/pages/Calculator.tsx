import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from "@/lib/supabase";

interface CalculationResults {
    systemSize: number;
    annualSavings: number;
    systemCost: number;
    subsidy: number;
    netCapex: number;
    netGain25Y: number;
    breakeven: number;
    monthlyYield: number;
    annualYield: number;
}

const Calculator = () => {
    const [city, setCity] = useState('Mumbai');
    const [monthlyBill, setMonthlyBill] = useState<string>('');
    const [isSloped, setIsSloped] = useState(false);
    const [results, setResults] = useState<CalculationResults | null>(null);
    const [loading, setLoading] = useState(false);

    const calculateAnalysis = async () => {
        const bill = parseFloat(monthlyBill);
        if (isNaN(bill) || bill <= 0) return;

        setLoading(true);

        // Base Logic from Specification
        const systemSize = bill / 800;
        const baseAnnualSavings = bill * 12 * 0.9;
        const systemCost = systemSize * 60000;

        // MNRE Subsidy Logic
        const subsidy = systemSize <= 5 ? 78000 : 94000;
        const netCapex = systemCost - subsidy;

        // ROI Calculation with Degradation (0.7%) and Escalation (3%)
        let totalSavings25Y = 0;
        const degradationRate = 0.007; // 0.7%
        const escalationRate = 0.03;  // 3%

        for (let year = 1; year <= 25; year++) {
            const annualSavingsThisYear = baseAnnualSavings *
                Math.pow(1 - degradationRate, year - 1) *
                Math.pow(1 + escalationRate, year - 1);
            totalSavings25Y += annualSavingsThisYear;
        }

        const netGain25Y = totalSavings25Y - netCapex;
        const breakeven = netCapex / baseAnnualSavings;

        // Yield Projections (Engineering Estimate)
        const annualYield = systemSize * 1500; // 1500 units per kW per year base
        const monthlyYield = annualYield / 12;

        const calculationResults = {
            systemSize,
            annualSavings: baseAnnualSavings,
            systemCost,
            subsidy,
            netCapex,
            netGain25Y,
            breakeven,
            monthlyYield,
            annualYield
        };

        setResults(calculationResults);

        // Supabase Insert Logic
        const { data, error } = await supabase
            .from("calculator")
            .insert([
                {
                    monthly_bill: bill,
                    asset_type: "Residential",
                    city: city,
                    roof_type: isSloped ? "Sloped" : "Flat",
                    system_size: parseFloat(systemSize.toFixed(2)),
                    estimated_savings: Math.round(netGain25Y)
                }
            ]);

        console.log("Calculator Insert:", data, error);
        setLoading(false);
    };

    return (
        <div className="bg-brand-dark min-h-screen pt-40 pb-32 relative overflow-hidden selection:bg-amber-400 selection:text-black">
            {/* Background Aesthetic */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 blur-[200px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-20 text-center lg:text-left"
                >
                    <span className="text-amber-400 font-black tracking-[0.4em] uppercase text-xs mb-6 block">Financial Intelligence Unit</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">Solar <span className="text-amber-400">ROI Architecture.</span></h1>
                    <p className="text-xl text-gray-400 max-w-2xl">High-fidelity financial modeling for decentralized energy assets. Calculate your path to grid autonomy.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Input Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-[#0E1628] rounded-[3rem] border border-amber-400/30 p-10 lg:p-14 shadow-[0_0_60px_rgba(251,191,36,0.08)] backdrop-blur-3xl"
                    >
                        <h3 className="text-2xl font-black text-white mb-12 flex items-center gap-4">
                            <span className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 border border-amber-400/20">
                                <span className="material-symbols-outlined font-black">settings_input_component</span>
                            </span>
                            Input Parameters
                        </h3>

                        <div className="space-y-10">
                            {/* Regional Dropdown */}
                            <div>
                                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Regional Irradiation Node</label>
                                <select
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    className="w-full bg-[#111827] border border-white/10 rounded-2xl p-5 text-white font-bold appearance-none cursor-pointer focus:border-amber-400/50 outline-none transition-all"
                                >
                                    {['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad'].map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Monthly Bill */}
                            <div>
                                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Monthly Utility Load (₹)</label>
                                <div className="relative">
                                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-amber-400 font-black text-xl">₹</span>
                                    <input
                                        type="number"
                                        placeholder="Enter average bill"
                                        value={monthlyBill}
                                        onChange={(e) => setMonthlyBill(e.target.value)}
                                        className="w-full bg-[#111827] border border-white/10 rounded-2xl p-5 pl-12 text-white font-bold focus:border-amber-400/50 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            {/* Surface Model */}
                            <div>
                                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Structural Surface Model</label>
                                <div className="flex p-2 bg-[#111827] rounded-full border border-white/5">
                                    <button
                                        onClick={() => setIsSloped(false)}
                                        className={`flex-1 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all ${!isSloped ? 'bg-amber-400 text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Flat
                                    </button>
                                    <button
                                        onClick={() => setIsSloped(true)}
                                        className={`flex-1 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all ${isSloped ? 'bg-amber-400 text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Sloped
                                    </button>
                                </div>
                            </div>

                            <button
                                onClick={calculateAnalysis}
                                disabled={loading}
                                className={`w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black rounded-[2rem] py-6 font-black uppercase tracking-[0.2em] shadow-[0_20px_40px_rgba(251,191,36,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'Initializing Analysis...' : 'Initialize Analysis'}
                                <span className={`material-symbols-outlined font-black ${loading ? 'animate-spin' : ''}`}>
                                    {loading ? 'sync' : 'rocket_launch'}
                                </span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Output Panel */}
                    <div className="min-h-[600px]">
                        <AnimatePresence mode="wait">
                            {results ? (
                                <motion.div
                                    key="results"
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -40 }}
                                    className="space-y-12"
                                >
                                    {/* ROI Highlight */}
                                    <motion.div
                                        initial={{ scale: 0.9 }}
                                        animate={{ scale: 1 }}
                                        className="bg-gradient-to-br from-emerald-900/40 to-emerald-700/10 border border-emerald-400/30 rounded-[3.5rem] p-12 md:p-16 text-center backdrop-blur-2xl relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 blur-3xl"></div>
                                        <h4 className="text-emerald-400 font-black text-xs uppercase tracking-[0.4em] mb-8">25-Year Projected Net Gain</h4>
                                        <div className="text-6xl md:text-8xl font-black text-emerald-400 mb-6 tracking-tighter">
                                            ₹{Math.round(results.netGain25Y / 100000).toLocaleString()}L
                                        </div>
                                        <p className="text-emerald-400/60 font-medium text-lg max-w-sm mx-auto">Cumulative infrastructure ROI after CAPEX recovery</p>
                                    </motion.div>

                                    {/* Technical Specs Header */}
                                    <div className="flex items-center justify-between border-b border-white/10 pb-6">
                                        <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">Technical Specification</div>
                                        <div className="text-white text-3xl font-black tracking-tighter italic">{results.systemSize.toFixed(1)} KW PAYLOAD</div>
                                    </div>

                                    {/* Specs Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {/* Left Card */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="bg-[#0E1628] rounded-[2.5rem] p-10 border border-white/10 shadow-3xl"
                                        >
                                            <div className="space-y-8">
                                                <div>
                                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2 font-mono">Cycle Yield (Monthly)</p>
                                                    <p className="text-3xl font-black text-white">{Math.round(results.monthlyYield).toLocaleString()} kWh</p>
                                                </div>
                                                <div className="h-px bg-white/5"></div>
                                                <div>
                                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2 font-mono">Annual Yield</p>
                                                    <p className="text-3xl font-black text-white">{Math.round(results.annualYield).toLocaleString()} kWh</p>
                                                </div>
                                                <div className="h-px bg-white/5"></div>
                                                <div>
                                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2 font-mono">Breakeven Horizon</p>
                                                    <p className="text-3xl font-black text-amber-400">{results.breakeven.toFixed(1)} Years</p>
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Right Card */}
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 }}
                                            className="bg-[#0E1628] rounded-[2.5rem] p-10 border border-white/10 shadow-3xl"
                                        >
                                            <div className="space-y-8">
                                                <div>
                                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2 font-mono">Asset Valuation</p>
                                                    <p className="text-3xl font-black text-white">₹{(results.systemCost / 1000).toFixed(1)}K</p>
                                                </div>
                                                <div className="h-px bg-white/5"></div>
                                                <div>
                                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2 font-mono">Institutional Credit (MNRE)</p>
                                                    <p className="text-3xl font-black text-emerald-400">₹{results.subsidy / 1000}K</p>
                                                </div>
                                                <div className="h-px bg-white/5"></div>
                                                <div>
                                                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2 font-mono">Net Capital Expenditure</p>
                                                    <p className="text-3xl font-black text-white">₹{Math.round(results.netCapex / 1000).toLocaleString()}K</p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full border-2 border-dashed border-white/10 rounded-[3.5rem] flex flex-col items-center justify-center p-20 text-center bg-white/[0.01]"
                                >
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mb-10 border border-white/10"
                                    >
                                        <span className="material-symbols-outlined text-4xl text-gray-700">query_stats</span>
                                    </motion.div>
                                    <h5 className="text-3xl font-black text-gray-500 mb-6 tracking-tighter uppercase whitespace-pre-line">Awaiting {'\n'} Input Parameters</h5>
                                    <p className="text-gray-600 max-w-xs mx-auto text-lg leading-relaxed lowercase font-medium">Configure metrics to initialize the architectural energy projection matrix.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Calculator;
