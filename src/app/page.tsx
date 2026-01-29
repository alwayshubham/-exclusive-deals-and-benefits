'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Footer from '@/components/Footer';
import {
  Zap,
  ShieldCheck,
  Rocket,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Globe,
  Layers,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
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
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="z-10"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold mb-8">
                <Sparkles className="h-4 w-4" />
                <span>Trusted by 5,000+ Founders Worldwide</span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                Launch faster with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500">
                  Premium Perks.
                </span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                Get exclusive access to $50k+ in software credits, deep discounts, and vetted tools. Stop overpaying for your tech stack and start building.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                <Link href="/deals">
                  <Button size="lg" className="px-10">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="outline" size="lg">How it Works</Button>
                </Link>
              </motion.div>

              <motion.div variants={itemVariants} className="mt-12 flex items-center space-x-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="block font-bold text-slate-900">Joined by elite teams</span>
                  <span className="text-slate-500">From YC to Sequoia backed startups</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-indigo-500/10 blur-[120px] rounded-full" />
              <Card className="p-0 border-slate-200 shadow-2xl relative z-10 overflow-hidden bg-white/40" hover={false}>
                <div className="bg-slate-900 px-6 py-4 flex items-center space-x-2 border-b border-slate-800">
                  <div className="flex space-x-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
                    <div className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex-1 text-center text-[10px] font-mono text-slate-500 truncate px-4">
                    app.startupperks.com/dashboard
                  </div>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="h-32 rounded-xl bg-indigo-50/50 border border-indigo-100 p-4">
                      <div className="h-2 w-12 bg-indigo-200 rounded-full mb-2" />
                      <div className="h-6 w-20 bg-indigo-600 rounded-lg" />
                    </div>
                    <div className="h-32 rounded-xl bg-slate-50 border border-slate-100 p-4">
                      <div className="h-2 w-12 bg-slate-200 rounded-full mb-2" />
                      <div className="h-6 w-24 bg-slate-900 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-14 rounded-xl border border-slate-100 flex items-center px-4 space-x-4">
                        <div className="h-8 w-8 rounded-lg bg-slate-100" />
                        <div className="flex-1 space-y-2">
                          <div className="h-2 w-1/3 bg-slate-200 rounded-full" />
                          <div className="h-2 w-full bg-slate-100 rounded-full" />
                        </div>
                        <div className="h-6 w-16 bg-slate-50 rounded-full" />
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 glass p-5 rounded-2xl shadow-xl z-20"
              >
                <Rocket className="h-10 w-10 text-emerald-500 mb-2" />
                <div className="font-bold text-slate-900 text-sm">Fast Track</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-12 glass p-4 rounded-xl shadow-xl z-20 flex items-center space-x-3"
              >
                <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Approved</div>
                  <div className="text-sm font-bold text-slate-900">AWS $5k Credits</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 border-y border-slate-100 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-10">Trusted and Integrated with</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-default">
            <div className="text-2xl font-black text-slate-900">AWS</div>
            <div className="text-2xl font-black text-slate-900 italic">Stripe</div>
            <div className="text-2xl font-black text-slate-900">HubSpot</div>
            <div className="text-2xl font-black text-slate-900">Linear</div>
            <div className="text-2xl font-black text-slate-900 tracking-tighter italic">Segment</div>
          </div>
        </div>
      </section>

      {/* Bento Features Section */}
      <section className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Everything you need to scale</h2>
            <p className="text-lg text-slate-500">Premium access to the world's best SaaS tools, simplified into one platform.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-4 h-full md:h-[600px]">
            <Card className="md:col-span-3 md:row-span-2 group flex flex-col justify-end overflow-hidden" delay={0.1}>
              <div className="absolute top-0 right-0 p-8">
                <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                  <Globe className="h-6 w-6" />
                </div>
              </div>
              <div className="relative z-10 mt-20">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Global Infrastructure</h3>
                <p className="text-slate-500">Get credits for AWS, Azure, and Google Cloud to power your startup globally from day one.</p>
              </div>
              {/* Visual element */}
              <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                <Globe className="h-64 w-64" />
              </div>
            </Card>

            <Card className="md:col-span-3 md:row-span-1 border-emerald-100 bg-emerald-50/20 group" delay={0.2}>
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Vetted Founders Only</h3>
                  <p className="text-slate-500 text-sm">We verify every account to ensure exclusive deals stay exclusive to real startup teams.</p>
                </div>
              </div>
            </Card>

            <Card className="md:col-span-3 md:row-span-1 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100 group overflow-hidden" delay={0.3}>
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Growth Analytics</h3>
                  <p className="text-slate-500 text-sm">Track your savings and tool usage with our powerful dashboard integrated across services.</p>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <ChevronRight className="h-6 w-6 text-indigo-400 group-hover:translate-x-2 transition-transform" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-10" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Ready to fuel your startup?</h2>
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto">Join thousands of founders who are building the future with Startup Perks.</p>
          <Link href="/register">
            <Button size="lg" className="px-12 rounded-full py-6 text-xl">Claim Your Deals Now</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
