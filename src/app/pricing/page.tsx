'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Footer from '@/components/Footer';
import {
    Check,
    Zap,
    ShieldCheck,
    Rocket,
    Sparkles,
    HelpCircle,
    Plus,
    Minus
} from 'lucide-react';
import { cn } from '@/utils/cn';

const TIERS = [
    {
        name: 'Starter',
        price: '$0',
        description: 'Perfect for solo founders and early hacks.',
        features: [
            'Access to Public Deals',
            'Basic User Dashboard',
            'One-click Claim Code',
            'Standard Support',
            'Weekly Newsletter'
        ],
        cta: 'Get Started Free',
        popular: false,
        color: 'slate'
    },
    {
        name: 'Pro',
        price: '$49',
        description: 'For growing teams scaling their product.',
        features: [
            'All Public & Locked Deals',
            'Priority Vetting Status',
            'Advanced Growth Analytics',
            'Team Collaboration (3 seats)',
            'Priority Partner Support',
            'Early Access to New Deals'
        ],
        cta: 'Start Pro Trial',
        popular: true,
        color: 'indigo'
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        description: 'Custom solutions for VC-backed unicorns.',
        features: [
            'Exclusive Infinite Database',
            'Dedicated Success Manager',
            'Whitelabel Portal',
            'Custom API Integrations',
            'Unlimited Team Seats',
            'quarterly Strategy Review'
        ],
        cta: 'Contact Sales',
        popular: false,
        color: 'slate'
    }
];

const FAQS = [
    {
        q: "How does the vetting process work?",
        a: "Our vetting team manually reviews startup applications within 48 hours. We look for active products, valid company registration, and proof of early traction."
    },
    {
        q: "Can I cancel my subscription anytime?",
        a: "Yes, you can cancel your Pro subscription at any time. You'll keep your access until the end of the current billing cycle."
    },
    {
        q: "Are the SaaS credits permanent?",
        a: "Each partner provides specific terms. Most credits are valid for 12 months, while some deep discounts are recurring for the first 2-3 years."
    }
];

export default function PricingPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <div className="flex flex-col min-h-screen bg-slate-50/50">
            {/* Header */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-black uppercase tracking-widest mb-6"
                    >
                        <Sparkles className="h-3 w-3" />
                        <span>Transparent Pricing</span>
                    </motion.div>
                    <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                        Invest in your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                            Startup's Growth.
                        </span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
                        Unlock $50k+ in software credits and deep discounts tailored for your stage.
                    </p>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TIERS.map((tier, idx) => (
                        <Card
                            key={tier.name}
                            delay={idx * 0.1}
                            className={cn(
                                "p-8 flex flex-col h-full bg-white border-none relative",
                                tier.popular ? "shadow-2xl shadow-indigo-200 ring-2 ring-indigo-600 scale-105" : "shadow-xl shadow-slate-200/50"
                            )}
                        >
                            {tier.popular && (
                                <div className="absolute top-0 right-8 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-10">
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest mb-2">{tier.name}</h3>
                                <div className="flex items-baseline mb-4">
                                    <span className="text-5xl font-black text-slate-900 tracking-tighter">{tier.price}</span>
                                    {tier.price !== 'Custom' && <span className="text-slate-400 font-bold text-lg ml-1">/mo</span>}
                                </div>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">{tier.description}</p>
                            </div>

                            <div className="space-y-4 mb-10 flex-1">
                                {tier.features.map((feature, fIdx) => (
                                    <div key={fIdx} className="flex items-center space-x-3 text-sm font-semibold text-slate-600">
                                        <div className={cn(
                                            "h-5 w-5 rounded-full flex items-center justify-center shrink-0",
                                            tier.popular ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400 font-bold"
                                        )}>
                                            <Check className="h-3 w-3" />
                                        </div>
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Button
                                variant={tier.popular ? 'primary' : 'outline'}
                                className={cn(
                                    "w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs",
                                    tier.popular ? "shadow-xl shadow-indigo-200" : "bg-slate-900 text-white border-none hover:bg-slate-800"
                                )}
                            >
                                {tier.cta}
                            </Button>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Comparisons / Social Proof */}
            <section className="py-24 bg-white border-y border-slate-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Frequently Asked Questions</h2>
                    <div className="space-y-4 text-left">
                        {FAQS.map((faq, i) => (
                            <div key={i} className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-bold text-slate-900">{faq.q}</span>
                                    {openFaq === i ? <Minus className="h-4 w-4 text-indigo-600" /> : <Plus className="h-4 w-4 text-slate-400" />}
                                </button>
                                {openFaq === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        className="p-6 pt-0 text-slate-500 font-medium leading-relaxed text-sm"
                                    >
                                        {faq.a}
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Mini CTA */}
            <section className="py-24 text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h3 className="text-2xl font-black text-slate-900 mb-8 tracking-tight italic">Still have questions?</h3>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="flex items-center space-x-2 text-indigo-600 font-bold p-4 hover:scale-105 transition-transform">
                            <HelpCircle className="h-5 w-5" />
                            <span>Read the Docs</span>
                        </button>
                        <button className="flex items-center space-x-2 text-indigo-600 font-bold p-4 hover:scale-105 transition-transform">
                            <Mail className="h-5 w-5" />
                            <span>Contact Support</span>
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

const Mail = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
);
