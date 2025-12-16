"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimelineItem {
    year: string;
    role: string;
    company: string;
    description: string;
}

interface TimelineProps {
    items: TimelineItem[];
    className?: string;
}

export function Timeline({ items, className }: TimelineProps) {
    return (
        <div className={cn("relative pl-8 border-l border-white/10 space-y-12", className)}>
            {items.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    {/* Dot Indicator */}
                    <div className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full bg-zinc-900 border-2 border-white/50 shadow-[0_0_10px_rgba(255,255,255,0.3)]" />

                    <div className="space-y-1">
                        <span className="text-sm font-mono text-white/50">{item.year}</span>
                        <h3 className="text-xl font-bold text-white">{item.role}</h3>
                        <h4 className="text-md text-white/80">{item.company}</h4>
                        <p className="text-zinc-400 text-sm max-w-xl pt-2 leading-relaxed">
                            {item.description}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
