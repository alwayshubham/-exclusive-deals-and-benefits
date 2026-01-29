import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/utils/cn';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    animate?: boolean;
    delay?: number;
    hover?: boolean;
}

const Card = ({ children, className, animate = true, delay = 0, hover = true }: CardProps) => {
    const Component = animate ? motion.div : 'div';
    const cardRef = useRef<HTMLDivElement>(null);

    // 3D Tilt Values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current || !hover) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <Component
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={hover ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            } : {}}
            initial={animate ? { opacity: 0, y: 20 } : undefined}
            whileInView={animate ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={cn(
                'relative overflow-hidden rounded-2xl p-6',
                'bg-white/70 backdrop-blur-md border border-slate-200/50',
                'shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]',
                'transition-shadow duration-300',
                className
            )}
        >
            {/* Subtle Gradient Glow */}
            <div
                className="absolute -top-24 -right-24 h-48 w-48 bg-indigo-500/5 blur-[80px] pointer-events-none"
                style={{ transform: "translateZ(50px)" }}
            />
            <div
                className="absolute -bottom-24 -left-24 h-48 w-48 bg-emerald-500/5 blur-[80px] pointer-events-none"
                style={{ transform: "translateZ(50px)" }}
            />

            <div style={{ transform: "translateZ(20px)" }}>
                {children}
            </div>
        </Component>
    );
};

export { Card };
