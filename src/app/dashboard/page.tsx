'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Footer from '@/components/Footer';
import {
    User, Mail, ShieldCheck,
    Package, Clock, CheckCircle2,
    Zap, AlertCircle, ArrowRight, Sparkles
} from 'lucide-react';
import axios from 'axios';
import Link from 'next/link';
import { cn } from '@/utils/cn';

interface Claim {
    _id: string;
    dealId: {
        logoUrl: string;
        partnerName: string;
        title: string;
    };
    claimCode: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}

export default function DashboardPage() {
    const { user, loading: authLoading } = useAuth();
    const [claims, setClaims] = useState<Claim[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            const fetchClaims = async () => {
                try {
                    const { data } = await axios.get('http://localhost:5000/api/claims/myclaims', {
                        headers: { Authorization: `Bearer ${user.token}` }
                    });
                    setClaims(data);
                } catch (error) {
                    console.error('Error fetching claims:', error);
                } finally {
                    setLoading(false);
                }
            };
            fetchClaims();
        }
    }, [user]);

    if (authLoading || loading) return null;
    if (!user) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <Card className="p-12 text-center max-w-sm">
                <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">Authentication Required</h2>
                <p className="text-slate-500 mb-8">Please login to access your dashboard and claim perks.</p>
                <Link href="/login">
                    <Button variant="primary" className="w-full">Sign In</Button>
                </Link>
            </Card>
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* Header */}
            <div className="relative pt-32 pb-16 overflow-hidden bg-slate-900">
                <div className="absolute inset-0 mesh-gradient opacity-20" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
                    >
                        <div>
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-indigo-300 text-[10px] font-black uppercase tracking-widest mb-4">
                                <Sparkles className="h-3 w-3" />
                                <span>Commander Center</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Mission Control.</h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href="/deals">
                                <Button variant="dark" className="bg-white/10 border-white/10 hover:bg-white/20">
                                    Browse New Perks
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* User Profile */}
                    <div className="lg:col-span-4 space-y-8">
                        <Card className="p-8 border-none shadow-2xl shadow-slate-200/50 bg-white sticky top-28">
                            <div className="flex flex-col items-center text-center mb-10">
                                <div className="h-28 w-28 rounded-[2rem] bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-4xl font-black mb-6 shadow-2xl shadow-indigo-500/20 rotate-3 animate-float transition-transform hover:scale-110 duration-500">
                                    <span className="-rotate-3">{user.name.charAt(0)}</span>
                                </div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">{user.name}</h2>
                                <div className="flex items-center text-slate-400 mt-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                                    <Mail className="h-3 w-3 mr-2" />
                                    <span className="text-xs font-bold">{user.email}</span>
                                </div>
                            </div>

                            <div className="space-y-4 pt-8 border-t border-slate-100">
                                <div className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                                    <div className="flex items-center space-x-3 text-slate-700">
                                        <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center">
                                            <ShieldCheck className="h-4 w-4 text-indigo-600" />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-400">Status</span>
                                    </div>
                                    {user.isVerified ? (
                                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 flex items-center">
                                            <CheckCircle2 className="h-3 w-3 mr-1.5" /> Verified
                                        </span>
                                    ) : (
                                        <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-100 flex items-center">
                                            <Clock className="h-3 w-3 mr-1.5" /> Pending
                                        </span>
                                    )}
                                </div>

                                {!user.isVerified && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="p-5 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-200 relative overflow-hidden group"
                                    >
                                        <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
                                            <Sparkles className="h-8 w-8 text-white" />
                                        </div>
                                        <p className="text-xs text-indigo-50 leading-relaxed font-bold relative z-10">
                                            Vetting in progress. Verified accounts unlock $100k+ in additional exclusive credits.
                                        </p>
                                    </motion.div>
                                )}
                            </div>
                        </Card>
                    </div>

                    {/* Claims History */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="flex items-center justify-between px-2">
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center">
                                <Package className="h-5 w-5 mr-3 text-indigo-600" />
                                Claimed Perks
                            </h3>
                            <div className="h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-500 shadow-sm">
                                {claims.length}
                            </div>
                        </div>

                        {claims.length === 0 ? (
                            <Card className="flex flex-col items-center justify-center py-24 text-center bg-white border-dashed border-2 border-slate-200">
                                <div className="h-20 w-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-300 mb-6 border border-slate-100">
                                    <Zap size={32} />
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 mb-2">Empty Toolkit</h4>
                                <p className="text-slate-500 mb-10 max-w-xs font-medium">You haven't claimed any perks yet. Time to supercharge your startup!</p>
                                <Link href="/deals">
                                    <Button size="lg" className="px-10 rounded-xl">Explore Exclusive Deals</Button>
                                </Link>
                            </Card>
                        ) : (
                            <div className="space-y-6">
                                {claims.map((claim, idx) => (
                                    <motion.div
                                        key={claim._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                    >
                                        <Card className="p-6 bg-white border-none shadow-xl shadow-slate-200/40 group hover:shadow-indigo-500/10 transition-all duration-500">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                                                <div className="flex items-center space-x-6">
                                                    <div className="h-16 w-16 rounded-2xl bg-white border border-slate-100 flex items-center justify-center p-2 shadow-sm shrink-0 group-hover:scale-110 transition-transform duration-500">
                                                        <img src={claim.dealId.logoUrl} alt={claim.dealId.partnerName} className="max-h-full max-w-full object-contain" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight mb-1">{claim.dealId.title}</h4>
                                                        <div className="flex items-center text-[10px] text-slate-400 font-black uppercase tracking-widest">
                                                            <Clock className="h-3 w-3 mr-1.5" />
                                                            <span>Claimed {new Date(claim.createdAt).toLocaleDateString()}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                                    <div className="flex flex-col items-start md:items-end">
                                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Activation Code</span>
                                                        <code className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-indigo-600 font-mono font-black text-sm shadow-sm select-all tracking-wider">
                                                            {claim.claimCode}
                                                        </code>
                                                    </div>
                                                    <div className={cn(
                                                        "h-10 px-4 rounded-xl flex items-center justify-center text-white shadow-lg",
                                                        claim.status === 'approved' ? "bg-emerald-500 shadow-emerald-500/20" :
                                                            claim.status === 'pending' ? "bg-amber-500 shadow-amber-500/20" :
                                                                "bg-red-500 shadow-red-500/20"
                                                    )} title={claim.status.toUpperCase()}>
                                                        {claim.status === 'approved' && <CheckCircle2 className="h-5 w-5" />}
                                                        {claim.status === 'pending' && <Clock className="h-5 w-5" />}
                                                        {claim.status === 'rejected' && <AlertCircle className="h-5 w-5" />}
                                                        <span className="ml-2 text-[10px] font-black uppercase tracking-widest">{claim.status}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
