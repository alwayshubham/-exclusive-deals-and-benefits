'use client';

import { motion } from 'framer-motion';
import { Layout } from 'lucide-react';

export default function Loading() {
    return (
        <div className="flex h-screen w-full flex-col items-center justify-center space-y-4">
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="text-indigo-600"
            >
                <Layout size={48} />
            </motion.div>
            <p className="text-slate-500 font-medium animate-pulse">Loading amazing perks...</p>
        </div>
    );
}
