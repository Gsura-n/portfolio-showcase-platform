"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CinematicRowProps {
    title: string;
    children: React.ReactNode;
    className?: string;
}

export function CinematicRow({ title, children, className }: CinematicRowProps) {
    const rowRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const checkScroll = () => {
        if (rowRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
            setShowLeftArrow(scrollLeft > 0);
            // Allow a small buffer (1px) for float calculation errors
            setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1);
        }
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener("resize", checkScroll);
        return () => window.removeEventListener("resize", checkScroll);
    }, [children]);

    const scroll = (direction: "left" | "right") => {
        if (rowRef.current) {
            const { clientWidth } = rowRef.current;
            const scrollAmount = clientWidth * 0.8; // Scroll 80% of the view
            rowRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className={cn("space-y-4 group/row", className)}>
            <h2 className="text-2xl md:text-3xl font-bold text-white/90 px-8 md:px-16">{title}</h2>

            <div className="relative group">
                {/* Left Arrow */}
                {showLeftArrow && (
                    <button
                        onClick={() => scroll("left")}
                        className="absolute left-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        <ChevronLeft className="w-8 h-8 text-white" />
                    </button>
                )}

                {/* Scroll Container */}
                {/* py-8 and -my-8 are crucial here: they create vertical breathing room for the hover scale effect 
            without changing the layout flow, preventing the 'clipping' issue. */}
                <div
                    ref={rowRef}
                    onScroll={checkScroll}
                    className="flex space-x-6 overflow-x-auto no-scrollbar py-10 px-8 md:px-16 scroll-smooth"
                >
                    {children}
                </div>

                {/* Right Arrow */}
                {showRightArrow && (
                    <button
                        onClick={() => scroll("right")}
                        className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        <ChevronRight className="w-8 h-8 text-white" />
                    </button>
                )}
            </div>
        </div>
    );
}
