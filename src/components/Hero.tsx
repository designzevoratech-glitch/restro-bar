"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ChevronDown, Play } from "lucide-react";

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

    return (
        <section ref={ref} className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden bg-black selection:bg-luxury-gold selection:text-black">
            {/* Dynamic Background Image with Zoom */}
            <motion.div
                style={{ scale, y: y1 }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[15s] scale-105"
                    style={{ backgroundImage: "url('/luxury_bar_hero.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
            </motion.div>

            {/* Film Grain Texture Overlay for that cinematic feel */}
            <div className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

            {/* Cinematic Frame Border */}
            <div className="absolute inset-4 md:inset-8 border border-white/10 rounded-3xl pointer-events-none z-10 flex flex-col justify-between p-6">
                <div className="flex justify-between w-full text-white/40 uppercase tracking-[0.4em] text-[8px] md:text-[10px] font-bold">
                    <span>The Royal India</span>
                    <span>Since 2026</span>
                </div>
                <div className="flex justify-between w-full text-white/40 uppercase tracking-[0.4em] text-[8px] md:text-[10px] font-bold">
                    <span>New Delhi</span>
                    <span>Luxury Dining</span>
                </div>
            </div>

            {/* Hero Content */}
            <motion.div
                style={{ opacity, y: y2 }}
                className="relative z-10 text-center px-6 max-w-6xl mx-auto flex flex-col items-center mt-16"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -45 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-20 h-20 md:w-24 md:h-24 border border-luxury-gold/30 rounded-full flex items-center justify-center mb-8 relative group cursor-pointer backdrop-blur-md bg-black/20"
                >
                    <div className="absolute inset-0 border border-luxury-gold/50 rounded-full animate-[ping_3s_ease-in-out_infinite]" />
                    <Play fill="#D4AF37" className="text-luxury-gold ml-1 group-hover:scale-125 transition-transform duration-500" size={32} />
                </motion.div>

                <div className="overflow-hidden mb-6 relative px-4">
                    <motion.h1
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                        className="text-5xl md:text-8xl lg:text-[8rem] font-playfair font-bold text-white tracking-tight leading-[1.05] drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
                    >
                        Experience the <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-gold via-yellow-200 to-luxury-gold italic pr-4 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                            Taste of Nightlife
                        </span>
                    </motion.h1>
                </div>

                <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "100%" }}
                    transition={{ duration: 1.5, delay: 0.6 }}
                    className="h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent max-w-[200px] md:max-w-sm mb-6"
                />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-gray-300 uppercase tracking-[0.2em] md:tracking-[0.3em] font-medium text-[10px] md:text-xs mb-12 flex flex-col md:flex-row items-center gap-2 md:gap-4"
                >
                    <span>Premium Food</span>
                    <span className="hidden md:block w-1 h-1 rounded-full bg-luxury-gold" />
                    <span>Signature Cocktails</span>
                    <span className="hidden md:block w-1 h-1 rounded-full bg-luxury-gold" />
                    <span>Live Music</span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full sm:w-auto"
                >
                    <Link
                        href="/reservations"
                        className="w-full sm:w-auto group relative px-10 py-4 bg-gradient-to-r from-[#D4AF37] to-[#8c7422] hover:from-[#e8c658] hover:to-[#a88a29] rounded-full text-black font-bold uppercase tracking-widest text-xs overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.2)] hover:shadow-[0_0_60px_rgba(212,175,55,0.4)] transition-all duration-500"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">Reserve Table</span>
                    </Link>
                    <Link
                        href="/menu"
                        className="w-full sm:w-auto px-10 py-4 rounded-full border border-white/20 text-white font-bold uppercase tracking-widest text-xs hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300 backdrop-blur-md bg-black/20"
                    >
                        Explore Menu
                    </Link>
                </motion.div>
            </motion.div>

            {/* Magic Glowing Orbs */}
            <div className="absolute top-[20%] left-[20%] w-64 md:w-96 h-64 md:h-96 bg-luxury-gold/10 rounded-full blur-[100px] md:blur-[120px] mix-blend-screen pointer-events-none animate-[pulse_4s_ease-in-out_infinite]" />
            <div className="absolute bottom-[20%] right-[20%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-yellow-600/5 rounded-full blur-[100px] md:blur-[150px] mix-blend-screen pointer-events-none" />

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-luxury-gold cursor-pointer z-20"
                onClick={() => {
                    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                }}
            >
                <span className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] font-bold font-inter text-luxury-gold/80 hover:text-luxury-gold transition-colors">Scroll to Discover</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="w-px h-8 md:h-12 bg-gradient-to-b from-luxury-gold to-transparent"
                />
            </motion.div>
        </section>
    );
};

export default Hero;
