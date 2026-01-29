'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Footer from '@/components/Footer';
import {
    Zap,
    Handshake,
    Target,
    Users,
    TrendingUp,
    Rocket,
    ChevronRight,
    ArrowRight,
    Sparkles,
    Globe,
    PieChart,
    BarChart
} from 'lucide-react';

export default function PartnerPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 overflow-hidden bg-slate-900">
                <div className="absolute inset-0 mesh-gradient opacity-20" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-indigo-300 text-xs font-black uppercase tracking-widest mb-6">
                                <Handshake className="h-3 w-3" />
                                <span>Partner with the Best</span>
                            </motion.div>

                            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]">
                                Accelerate your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                                    GTM Strategy.
                                </span>
                            </motion.h1>

                            <motion.p variants={itemVariants} className="text-xl text-slate-400 mb-10 leading-relaxed">
                                Connect your SaaS with 5,000+ high-growth founders. Scale your customer base through exclusive, high-intent perks.
                            </motion.p>

                            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                                <Button size="lg" className="px-10 rounded-full">
                                    Become a Partner
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                                <Button variant="dark" size="lg" className="px-10 rounded-full border-white/10">
                                    View Demo
                                </Button>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative hidden lg:block"
                        >
                            <div className="absolute inset-0 bg-indigo-500/20 blur-[120px] rounded-full" />
                            <Card className="bg-slate-800/50 border-white/10 p-8 relative z-10 backdrop-blur-3xl shadow-2xl" hover={false}>
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-white font-bold tracking-tight">Partner Performance</span>
                                        <TrendingUp className="text-emerald-400 h-5 w-5" />
                                    </div>
                                    <div className="h-48 flex items-end justify-between gap-2">
                                        {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ height: 0 }}
                                                animate={{ height: `${h}%` }}
                                                transition={{ delay: 0.5 + (i * 0.1), duration: 1 }}
                                                className="flex-1 bg-indigo-500 rounded-t-lg opacity-80"
                                            />
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                                        <div className="text-center">
                                            <div className="text-2xl font-black text-white">4.2k</div>
                                            <div className="text-[10px] uppercase font-black tracking-widest text-slate-500">Activations</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-black text-emerald-400">+28%</div>
                                            <div className="text-[10px] uppercase font-black tracking-widest text-slate-500">MoM Growth</div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Benefits Content */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Why high-growth SaaS partner with us.</h2>
                        <p className="text-lg text-slate-500">We don't just list perks. We build a high-conversion channel for your product.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="p-8 border-slate-100 shadow-xl shadow-slate-200/50 group" hover={true}>
                            <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-8 group-hover:scale-110 transition-transform">
                                <Users className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">High-Intent Audience</h3>
                            <p className="text-slate-500 leading-relaxed">Reach verified founders who are actively building their tech stacks and looking for premium tools.</p>
                        </Card>

                        <Card className="p-8 border-slate-100 shadow-xl shadow-slate-200/50 group" hover={true} delay={0.1}>
                            <div className="h-14 w-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 mb-8 group-hover:scale-110 transition-transform">
                                <PieChart className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Performance Insights</h3>
                            <p className="text-slate-500 leading-relaxed">Deep analytics into how your perk is performing, conversion rates, and founder demographics.</p>
                        </Card>

                        <Card className="p-8 border-slate-100 shadow-xl shadow-slate-200/50 group" hover={true} delay={0.2}>
                            <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-8 group-hover:scale-110 transition-transform">
                                <BarChart className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Zero Friction GTM</h3>
                            <p className="text-slate-500 leading-relaxed">Our standardized claim process ensures smooth transition from our platform to your onboarding.</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Integration Logos */}
            <section className="py-20 border-y border-slate-100 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12">Integrate with your existing stack</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
                        <div className="text-2xl font-black text-slate-900">Salesforce</div>
                        <div className="text-2xl font-black text-slate-900 italic">HubSpot</div>
                        <div className="text-2xl font-black text-slate-900 tracking-tighter">Zapier</div>
                        <div className="text-2xl font-black text-slate-900">Segment</div>
                        <div className="text-2xl font-black text-slate-900 italic">Slack</div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 mesh-gradient opacity-5" />
                <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                    <Card className="max-w-4xl mx-auto p-12 md:p-20 border-none shadow-2xl bg-slate-900 text-white overflow-hidden" hover={false}>
                        <Zap className="absolute -top-12 -right-12 h-64 w-64 text-indigo-500 opacity-10 rotate-12" />
                        <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Ready to scale your SaaS?</h2>
                        <p className="text-xl text-indigo-200 mb-12 max-w-2xl mx-auto font-medium">Join 50+ premium partners and start connecting with the next generation of unicorn founders.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button size="lg" className="px-12 rounded-full py-6 text-xl w-full sm:w-auto">Apply to Partner</Button>
                            <button className="text-white font-bold flex items-center hover:translate-x-1 transition-transform p-4">
                                Speak with Sales <ArrowRight className="ml-2 h-5 w-5" />
                            </button>
                        </div>
                    </Card>
                </div>
            </section>

            <Footer />
        </div>
    );
}
