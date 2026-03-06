"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AnnouncementPopup() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Show announcement after 1 second
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-lg"
                >
                    <div className="relative group bg-black/60 backdrop-blur-xl border border-luxury-gold/30 rounded-full px-2 py-2 flex items-center shadow-[0_4px_30px_rgba(212,175,55,0.15)] hover:bg-black/80 transition-all duration-500">
                        {/* Animated border glow */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-luxury-gold/0 via-luxury-gold/20 to-luxury-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                        <div className="bg-gradient-to-r from-luxury-gold to-yellow-600 text-black px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 shrink-0 animate-pulse">
                            <Sparkles size={12} /> Live
                        </div>

                        <Link
                            href="/events"
                            onClick={() => setIsOpen(false)}
                            className="flex-grow mx-3 flex items-center justify-between text-sm overflow-hidden"
                        >
                            <span className="text-gray-200 truncate pr-4 font-inter text-xs md:text-sm">
                                <span className="text-white font-bold mr-1">Neon Nights:</span> DJ Zedd this Saturday
                            </span>
                            <div className="text-luxury-gold flex items-center gap-1 text-xs uppercase tracking-widest font-bold whitespace-nowrap group-hover:text-white transition-colors">
                                Book <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsOpen(false);
                            }}
                            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors shrink-0"
                            aria-label="Close announcement"
                        >
                            <X size={14} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
