'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Footer from '@/components/Footer';
import { Search, Filter, Lock, Unlock, ArrowRight, Tag, Sparkles } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { cn } from '@/utils/cn';
import { Deal } from '@/types/deal';

const CATEGORIES = ['All', 'Cloud', 'Marketing', 'Analytics', 'Productivity', 'Design'];
const ACCESS_LEVELS = ['All', 'public', 'locked'];

export default function DealsPage() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [filteredDeals, setFilteredDeals] = useState<Deal[]>([]);
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeAccess, setActiveAccess] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDeals = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/deals');
                setDeals(data);
                setFilteredDeals(data);
            } catch (error) {
                console.error('Error fetching deals:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDeals();
    }, []);

    useEffect(() => {
        let result = deals;
        if (activeCategory !== 'All') {
            result = result.filter(deal => deal.category === activeCategory);
        }
        if (activeAccess !== 'All') {
            result = result.filter(deal => deal.accessLevel === activeAccess);
        }
        if (search) {
            result = result.filter(deal =>
                deal.title.toLowerCase().includes(search.toLowerCase()) ||
                deal.partnerName.toLowerCase().includes(search.toLowerCase())
            );
        }
        setFilteredDeals(result);
    }, [search, activeCategory, activeAccess, deals]);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50/50">
            {/* Header / Search Area */}
            <div className="relative pt-32 pb-16 overflow-hidden bg-slate-900">
                <div className="absolute inset-0 mesh-gradient opacity-20" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div className="max-w-xl">
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-4"
                            >
                                <Sparkles className="h-3 w-3" />
                                <span>Curated for Founders</span>
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight"
                            >
                                Exclusive Perks.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-slate-400 text-lg leading-relaxed"
                            >
                                Browse through our curated catalog of elite SaaS benefits and start saving thousands today.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl w-full md:w-auto"
                        >
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-white transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search deals..."
                                    className="pl-12 pr-6 py-4 bg-transparent text-white placeholder-slate-500 outline-none w-full md:w-80 font-medium"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Catalog Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1">
                {/* Categories */}
                <div className="flex flex-col gap-6 mb-12">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2 flex items-center">
                            <Tag className="h-3 w-3 mr-2" />
                            Category:
                        </span>
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border",
                                    activeCategory === cat
                                        ? "bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/10 scale-105"
                                        : "bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900 shadow-sm"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2 flex items-center">
                            <Filter className="h-3 w-3 mr-2" />
                            Access Level:
                        </span>
                        {ACCESS_LEVELS.map((level) => (
                            <button
                                key={level}
                                onClick={() => setActiveAccess(level)}
                                className={cn(
                                    "px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border capitalize",
                                    activeAccess === level
                                        ? "bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/10 scale-105"
                                        : "bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900 shadow-sm"
                                )}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="h-80 bg-slate-200/50 rounded-3xl animate-pulse border border-slate-100" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredDeals.map((deal, idx) => (
                                <Card
                                    key={deal._id}
                                    delay={idx * 0.05}
                                    className="p-8 flex flex-col h-full border-none shadow-2xl shadow-slate-200/50 bg-white group"
                                >
                                    <div className="flex justify-between items-start mb-8">
                                        <div className="h-20 w-20 rounded-2xl bg-white shadow-lg shadow-slate-200/50 border border-slate-100 flex items-center justify-center overflow-hidden p-3 group-hover:scale-110 transition-transform duration-500">
                                            <img src={deal.logoUrl} alt={deal.partnerName} className="max-h-full max-w-full object-contain" />
                                        </div>
                                        <div className={cn(
                                            "px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center space-x-1.5",
                                            deal.accessLevel === 'locked'
                                                ? "bg-amber-50 text-amber-600 border border-amber-100"
                                                : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                        )}>
                                            {deal.accessLevel === 'locked' ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                                            <span>{deal.accessLevel}</span>
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex items-center space-x-2 text-indigo-600/70 text-[10px] font-black uppercase tracking-[0.2em] mb-3">
                                            <Tag className="h-3 w-3" />
                                            <span>{deal.category}</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors leading-tight">
                                            {deal.title}
                                        </h3>
                                        <p className="text-slate-500 text-sm mb-8 leading-relaxed line-clamp-2">
                                            {deal.description}
                                        </p>
                                    </div>

                                    <div className="pt-6 border-t border-slate-100">
                                        <Link href={`/deals/${deal._id}`}>
                                            <Button variant="dark" className="w-full justify-between group/btn py-4 rounded-xl">
                                                Claim Benefit
                                                <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {!loading && filteredDeals.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-32 bg-white rounded-[40px] border border-slate-200 shadow-xl"
                    >
                        <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search size={32} className="text-slate-300" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">No matching deals found</h3>
                        <p className="text-slate-500">We couldn't find any deals matching your current filters.</p>
                        <Button variant="ghost" className="mt-8" onClick={() => { setSearch(''); setActiveCategory('All') }}>
                            Clear all filters
                        </Button>
                    </motion.div>
                )}
            </div>

            <Footer />
        </div>
    );
}
