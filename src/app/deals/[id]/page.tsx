'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Footer from '@/components/Footer';
import {
    ArrowLeft, CheckCircle, ShieldCheck,
    Info, Sparkles, Lock, CreditCard, ExternalLink,
    ClipboardCheck, Unlock, Zap, ChevronLeft
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import axios from 'axios';
import { cn } from '@/utils/cn';

interface Deal {
    _id: string;
    title: string;
    partnerName: string;
    description: string;
    logoUrl: string;
    accessLevel: 'locked' | 'public';
    benefitDetails: string;
    eligibility: string;
    category: string;
}

export default function DealDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const { user } = useAuth();
    const [deal, setDeal] = useState<Deal | null>(null);
    const [loading, setLoading] = useState(true);
    const [claiming, setClaiming] = useState(false);
    const [claimSuccess, setClaimSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDeal = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/deals/${id}`);
                setDeal(data);
            } catch (err) {
                console.error('Error fetching deal:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchDeal();
    }, [id]);

    const handleClaim = async () => {
        if (!user) {
            router.push('/login');
            return;
        }

        setClaiming(true);
        setError('');

        try {
            await axios.post(
                'http://localhost:5000/api/claims',
                { dealId: id },
                { headers: { Authorization: `Bearer ${user.token}` } }
            );
            setClaimSuccess(true);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to claim deal');
        } finally {
            setClaiming(false);
        }
    };

    if (loading) return null;
    if (!deal) return <div className="min-h-screen flex items-center justify-center">Deal not found</div>;

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* Minimal Header */}
            <div className="relative pt-32 pb-12 overflow-hidden bg-slate-900">
                <div className="absolute inset-0 mesh-gradient opacity-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.button
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => router.back()}
                        className="inline-flex items-center text-slate-400 hover:text-white mb-6 font-bold text-xs uppercase tracking-widest transition-colors mb-8"
                    >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Back to catalog
                    </motion.button>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 mb-20 flex-1 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-8">
                        <Card className="p-10 border-none shadow-2xl shadow-slate-200/50 bg-white">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 mb-12">
                                <div className="flex items-center space-x-8">
                                    <div className="h-28 w-28 rounded-3xl bg-white shadow-2xl shadow-slate-200/50 border border-slate-100 flex items-center justify-center p-4 group-hover:scale-105 transition-transform duration-500">
                                        <img src={deal.logoUrl} alt={deal.partnerName} className="max-h-full max-w-full object-contain" />
                                    </div>
                                    <div>
                                        <div className="flex items-center space-x-2 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                                            <Sparkles className="h-3 w-3" />
                                            <span>Verified Partner</span>
                                        </div>
                                        <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight leading-none">{deal.title}</h1>
                                        <p className="text-xl font-bold text-slate-400 italic">By {deal.partnerName}</p>
                                    </div>
                                </div>
                                <div className={cn(
                                    "self-start px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center space-x-2 border shadow-sm",
                                    deal.accessLevel === 'locked'
                                        ? "bg-amber-50 text-amber-600 border-amber-100"
                                        : "bg-emerald-50 text-emerald-600 border-emerald-100"
                                )}>
                                    {deal.accessLevel === 'locked' ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                                    <span>{deal.accessLevel}</span>
                                </div>
                            </div>

                            <div className="space-y-12">
                                <div>
                                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center">
                                        <Info className="h-4 w-4 mr-2 text-indigo-600" />
                                        Platform Overview
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed text-xl font-medium">
                                        {deal.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center">
                                            <Zap className="h-4 w-4 mr-2 text-indigo-600" />
                                            The Benefit
                                        </h3>
                                        <p className="text-slate-900 font-bold text-lg leading-relaxed">{deal.benefitDetails}</p>
                                    </div>

                                    <div className="p-8 bg-indigo-50/50 rounded-[2rem] border border-indigo-100">
                                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center">
                                            <ShieldCheck className="h-4 w-4 mr-2 text-indigo-600" />
                                            Who's Eligible
                                        </h3>
                                        <p className="text-slate-700 font-bold italic leading-relaxed">
                                            {deal.eligibility}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar Actions */}
                    <div className="lg:col-span-4 space-y-8">
                        <Card className="p-10 border-none shadow-2xl shadow-indigo-600/10 bg-slate-900 text-white relative overflow-hidden sticky top-28">
                            <div className="absolute inset-0 mesh-gradient opacity-10 pointer-events-none" />
                            <Zap className="absolute -bottom-12 -right-12 h-48 w-48 text-indigo-500 opacity-20 pointer-events-none rotate-12" />

                            <h3 className="text-2xl font-black mb-4 relative z-10 tracking-tight">Claim Benefit.</h3>
                            <p className="text-indigo-200 mb-10 relative z-10 text-sm font-medium leading-relaxed">
                                {deal.accessLevel === 'locked'
                                    ? "This perk is reserved for verified startup teams. Join the circle to unlock."
                                    : "This premium benefit is ready to be added to your stack."}
                            </p>

                            {claimSuccess ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="space-y-4"
                                >
                                    <div className="bg-emerald-500/20 backdrop-blur-md rounded-2xl p-6 border border-emerald-500/30 flex items-center space-x-4">
                                        <CheckCircle className="h-8 w-8 text-emerald-400" />
                                        <span className="font-black uppercase tracking-tight text-sm">Transfer Complete</span>
                                    </div>
                                    <Link href="/dashboard" className="block">
                                        <Button variant="primary" className="w-full bg-white text-indigo-600 hover:bg-slate-100 border-none py-4 rounded-xl shadow-xl">
                                            Check Dashboard
                                        </Button>
                                    </Link>
                                </motion.div>
                            ) : (
                                <div className="space-y-6 relative z-10">
                                    {error && (
                                        <div className="bg-red-500/20 text-white p-4 rounded-2xl text-xs font-bold border border-red-500/30">
                                            {error}
                                        </div>
                                    )}
                                    <Button
                                        size="lg"
                                        className="w-full bg-white text-indigo-600 hover:bg-slate-50 border-white shadow-2xl py-5 rounded-2xl font-black uppercase tracking-widest text-xs"
                                        onClick={handleClaim}
                                        isLoading={claiming}
                                    >
                                        Activate Code
                                    </Button>
                                    <p className="text-center text-[10px] text-indigo-400 font-black uppercase tracking-[0.15em]">
                                        Instant Activation
                                    </p>
                                </div>
                            )}
                        </Card>

                        <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Partner Support</h4>
                            <p className="text-sm text-slate-500 mb-6 leading-relaxed font-medium">Need help with this benefit? Our concierge team is standing by.</p>
                            <button className="text-indigo-600 text-xs font-black uppercase tracking-widest flex items-center hover:scale-105 transition-transform group">
                                Open Ticket
                                <ExternalLink className="h-3 w-3 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
