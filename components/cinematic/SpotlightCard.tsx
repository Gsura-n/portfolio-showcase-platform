"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
    title: string;
    category: string;
    image?: string;
    className?: string;
}

export function SpotlightCard({ title, category, image, className }: SpotlightCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.05, zIndex: 10 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative flex-shrink-0 w-[300px] h-[170px] bg-zinc-900 rounded-md overflow-hidden cursor-pointer group border border-white/5 transition-all duration-300",
                // The Backlight Glow Effect:
                "hover:border-white/50 hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)]",
                className
            )}
        >
            {/* Background Image / Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
            {image && (
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                />
            )}

            {/* Content overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-lg">{title}</h3>
                <div className="flex items-center space-x-2 text-xs text-green-400 font-medium">
                    <span>98% Match</span>
                    <span className="text-white/40">•</span>
                    <span className="text-white/80">{category}</span>
                </div>
            </div>
        </motion.div>
    );
}
