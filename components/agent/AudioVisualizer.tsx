"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface AudioVisualizerProps {
    state: "idle" | "listening" | "thinking" | "speaking";
}

export function AudioVisualizer({ state }: AudioVisualizerProps) {
    // We'll simulate audio levels for now
    const [levels, setLevels] = useState<number[]>([1, 1, 1, 1, 1]);

    useEffect(() => {
        if (state === "idle") {
            setLevels([1, 1, 1, 1, 1]);
            return;
        }

        const interval = setInterval(() => {
            setLevels(Array(5).fill(0).map(() => Math.random() * 20 + 5)); // Random bars
        }, 100);

        return () => clearInterval(interval);
    }, [state]);

    const getColor = () => {
        switch (state) {
            case "listening": return "bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)]";
            case "thinking": return "bg-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.6)]";
            case "speaking": return "bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.6)]";
            default: return "bg-zinc-500 shadow-none";
        }
    };

    return (
        <div className="flex items-center justify-center space-x-2 h-32">
            {/* Central Orb */}
            <motion.div
                animate={{
                    scale: state === "idle" ? 1 : [1, 1.2, 1],
                    opacity: state === "idle" ? 0.5 : 1,
                }}
                transition={{
                    repeat: Infinity,
                    duration: state === "thinking" ? 0.5 : 2,
                }}
                className={`w-16 h-16 rounded-full transition-colors duration-500 ${getColor()}`}
            />

            {/* Waveform Bars (Hidden when idle) */}
            {state !== "idle" && levels.map((h, i) => (
                <motion.div
                    key={i}
                    animate={{ height: h * 2 }}
                    className={`w-2 rounded-full ${getColor().split(' ')[0]}`}
                />
            ))}
        </div>
    );
}
