"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ZoomIn, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const images = [
    { src: "/gallery_1.png", scale: "col-span-1 row-span-2", alt: "Luxury Ambience" },
    { src: "/gallery_2.png", scale: "col-span-1 row-span-1", alt: "Premium Cocktail" },
    { src: "/gallery_3.png", scale: "col-span-2 row-span-1", alt: "Gourmet Dining" },
    { src: "/atmosphere.png", scale: "col-span-1 row-span-1", alt: "Interior Details" },
    { src: "/menu_cocktail.png", scale: "col-span-2 row-span-2 md:col-span-1", alt: "Signature Drink" },
];

export default function HomeGallery() {
    const [selectedImg, setSelectedImg] = useState<string | null>(null);

    return (
        <section className="py-24 bg-zinc-950 border-t border-white/5 relative z-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
                            Visual Splendor
                        </span>
                        <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white">
                            Savor the <span className="gold-gradient">Moments</span>
                        </h2>
                    </motion.div>
                    <Link
                        href="/gallery"
                        className="group flex items-center gap-2 text-luxury-gold uppercase tracking-widest text-sm font-bold transition-all duration-300"
                    >
                        View Full Gallery <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>

                {/* Masonry Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[250px] gap-4 md:gap-6">
                    {images.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className={`relative group rounded-3xl overflow-hidden cursor-pointer ${img.scale}`}
                            onClick={() => setSelectedImg(img.src)}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <div className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-luxury-gold transform scale-50 group-hover:scale-100 transition-transform duration-500 border border-luxury-gold/50">
                                    <ZoomIn size={24} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-6 backdrop-blur-xl"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button
                            className="absolute top-8 right-8 text-white hover:text-luxury-gold transition-colors p-4"
                            onClick={() => setSelectedImg(null)}
                        >
                            <X size={40} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", damping: 25 }}
                            src={selectedImg}
                            alt="Enlarged view"
                            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-[0_0_50px_rgba(212,175,55,0.15)] border border-white/10"
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
