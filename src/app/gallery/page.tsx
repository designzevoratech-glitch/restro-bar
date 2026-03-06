"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Search, ZoomIn } from "lucide-react";

const images = [
    { src: "/gallery_1.png", scale: "col-span-1 row-span-2" },
    { src: "/gallery_2.png", scale: "col-span-1 row-span-1" },
    { src: "/gallery_3.png", scale: "col-span-2 row-span-2" },
    { src: "/atmosphere.png", scale: "col-span-1 row-span-1" },
    { src: "/menu_cocktail.png", scale: "col-span-1 row-span-2" },
    { src: "/event_dj.png", scale: "col-span-2 row-span-1" },
    { src: "/luxury_bar_hero.png", scale: "col-span-1 row-span-1" },
];

export default function GalleryPage() {
    return (
        <main className="min-h-screen bg-black pt-32 pb-24">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <header className="mb-20 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
                    >
                        Visual Journey
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-8xl font-playfair font-bold text-white mb-8"
                    >
                        Captured <span className="gold-gradient">Moments</span>
                    </motion.h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Step into the world of The Royal India through our eyes. A collection of
                        stories told through lighting, ambiance, and food.
                    </p>
                </header>

                <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-6 md:gap-8">
                    {images.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className={`relative group rounded-3xl overflow-hidden cursor-pointer ${img.scale}`}
                        >
                            <img
                                src={img.src}
                                alt={`Gallery ${i}`}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-luxury-gold flex items-center justify-center text-black transform scale-50 group-hover:scale-100 transition-transform duration-500">
                                    <ZoomIn size={24} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-24 text-center"
                >
                    <button className="gold-button px-12 py-5 rounded-full text-black font-bold uppercase tracking-widest text-sm">
                        Load More Moments
                    </button>
                </motion.div>
            </div>
        </main>
    );
}
