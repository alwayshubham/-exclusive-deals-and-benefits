import React from 'react';
import Link from 'next/link';
import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-6">
                            <Zap className="h-7 w-7 text-indigo-600 fill-indigo-600" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-400">
                                Startup Perks
                            </span>
                        </Link>
                        <p className="text-slate-500 text-sm leading-relaxed mb-6">
                            Empowering the next generation of founders with exclusive access to premium tools and SaaS benefits.
                        </p>
                        <div className="flex items-center space-x-4">
                            <Link href="#" className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all">
                                <Twitter className="h-4 w-4" />
                            </Link>
                            <Link href="#" className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all">
                                <Github className="h-4 w-4" />
                            </Link>
                            <Link href="#" className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all">
                                <Linkedin className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
                        <ul className="space-y-4">
                            <li><Link href="/deals" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">Browse All Deals</Link></li>
                            <li><Link href="/partner" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">How it Works (Partners)</Link></li>
                            <li><Link href="/pricing" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">SaaS Benefits & Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Support</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">Cookies</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Newsletter</h4>
                        <p className="text-slate-500 text-sm mb-6">Get the latest deals delivered to your inbox weekly.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                            />
                            <button className="absolute right-2 top-2 h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-700 transition-colors">
                                <Mail className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-400 text-xs mb-4 md:mb-0">
                        © {new Date().getFullYear()} Startup Perks Inc. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-xs text-slate-400">
                        <span>Made with 🤍 for Founders.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
