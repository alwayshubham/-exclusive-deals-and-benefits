import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils/cn';

interface ButtonProps extends HTMLMotionProps<'button'> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    children?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
        const variants = {
            primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/25 border border-indigo-500/50',
            secondary: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-500/25 border border-emerald-500/50',
            outline: 'border border-slate-200 bg-white/50 backdrop-blur-sm hover:border-indigo-600 hover:text-indigo-600 shadow-sm',
            ghost: 'bg-transparent hover:bg-slate-100 text-slate-600',
            dark: 'bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-black/20 border border-slate-700',
        };

        const sizes = {
            sm: 'px-4 py-2 text-sm font-medium',
            md: 'px-6 py-3 text-base font-medium',
            lg: 'px-8 py-4 text-lg font-semibold',
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98, y: 0 }}
                className={cn(
                    'relative inline-flex items-center justify-center rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none overflow-hidden',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {/* Shimmer effect for primary */}
                {variant === 'primary' && (
                    <motion.div
                        initial={{ left: '-100%' }}
                        animate={{ left: '100%' }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                    />
                )}

                {isLoading ? (
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : null}
                <span className="relative">{children}</span>
            </motion.button>
        );
    }
);

Button.displayName = 'Button';

export { Button };
