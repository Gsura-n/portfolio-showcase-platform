"use client";

import { motion } from "framer-motion";
import { Mic, Search, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Hero() {
    return (
        <div className="relative h-[80vh] w-full flex flex-col justify-end pb-24 px-12 md:px-24 overflow-hidden">
            {/* Background Gradient (Simulating a movie poster backdrop) */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
            <div
                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] 
        bg-cover bg-center opacity-40 z-0"
            />

            <div className="z-20 max-w-4xl space-y-6">
                {/* 'Series' Tag */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="flex items-center space-x-2 text-accent-foreground/80 font-medium tracking-widest text-sm uppercase"
                >
                    <span className="text-red-600 font-bold">N</span>
                    <span>Original Series</span>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-glow leading-tight"
                >
                    The Architect<br />
                    <span className="text-3xl md:text-5xl font-normal text-white/80">Cybersecurity & Salesforce</span>
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="text-lg md:text-xl text-white/70 max-w-2xl"
                >
                    A masterclass in securing enterprise clouds. Watch as complex Resume Data transforms into visual storytelling. Now streaming on this Portfolio.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className="flex items-center space-x-4 pt-4"
                >
                    <Link
                        href="/agent"
                        className="group flex items-center space-x-3 bg-white text-black px-8 py-3 rounded-md font-bold hover:bg-white/90 transition-all text-lg"
                    >
                        <Mic className="w-6 h-6" />
                        <span>Ask the Agent</span>
                    </Link>

                    <button className="flex items-center space-x-2 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-md font-semibold hover:bg-white/30 transition-all border border-white/10">
                        <Search className="w-5 h-5" />
                        <span>More Info</span>
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
