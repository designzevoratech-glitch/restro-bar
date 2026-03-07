"use client";

import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
    { name: "Rohit K.", text: "The vibe here is unmatched! DJ killed it, and the custom cocktails were out of this world. Definitely the best resto-bar in town.", rating: 5, date: "2 days ago" },
    { name: "Ananya S.", text: "A perfect blend of fine dining and nightlife. The Saffron Martini was incredible, and the dim, moody lighting makes it perfect for dates.", rating: 5, date: "1 week ago" },
    { name: "Vikram P.", text: "Food is absolute top tier. It's rare to find a bar with such an extensive and authentic North Indian menu. Highly recommend the Galouti Kebab.", rating: 5, date: "3 weeks ago" },
    { name: "Neha D.", text: "Loved the aesthetic! The gold accents and dark theme are super instagrammable. Music was just the right volume.", rating: 4, date: "1 month ago" },
    { name: "Siddharth R.", text: "Service was impeccable. Even though it was a crowded Saturday night, the staff was attentive and our drinks arrived fast.", rating: 5, date: "1 month ago" },
];

export default function Reviews() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const x1 = useTransform(scrollYProgress, [0, 1], [0, -600]);
    const x2 = useTransform(scrollYProgress, [0, 1], [-600, 0]);

    return (
        <section ref={containerRef} className="py-24 bg-zinc-950 overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_70%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 text-center mb-16 relative z-10">
                <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
                    Client Echoes
                </span>
                <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-6">
                    What the <span className="gold-gradient">City Says</span>
                </h2>
                <p className="text-gray-400 max-w-xl mx-auto">
                    Don't just take our word for it. Hear from those who have experienced the
                    vibrant energy and culinary mastery of The Royal India.
                </p>
            </div>

            <div className="flex flex-col gap-6 w-full max-w-[100vw] overflow-visible">
                {/* Row 1 - Moves Left */}
                <motion.div style={{ x: x1 }} className="flex gap-6 whitespace-nowrap px-6">
                    {[...reviews, ...reviews].map((review, i) => (
                        <div key={`r1-${i}`} className="inline-block w-[350px] md:w-[450px] p-8 rounded-3xl bg-black border border-white/5 hover:border-luxury-gold/30 transition-all group relative shrink-0">
                            <Quote className="absolute top-6 right-6 text-white/5 group-hover:text-luxury-gold/20 transition-colors w-16 h-16" />
                            <div className="flex gap-1 mb-6">
                                {[...Array(review.rating)].map((_, j) => (
                                    <Star key={j} size={16} className="fill-luxury-gold text-luxury-gold" />
                                ))}
                            </div>
                            <p className="text-gray-300 text-lg leading-relaxed mb-8 whitespace-normal font-inter italic">
                                "{review.text}"
                            </p>
                            <div className="flex justify-between items-end border-t border-white/10 pt-4 mt-auto">
                                <h4 className="text-white font-bold tracking-wider uppercase text-sm">{review.name}</h4>
                                <span className="text-gray-600 text-xs">{review.date}</span>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Row 2 - Moves Right */}
                <motion.div style={{ x: x2 }} className="flex gap-6 whitespace-nowrap px-6 ml-12">
                    {[...[...reviews].reverse(), ...reviews].map((review, i) => (
                        <div key={`r2-${i}`} className="inline-block w-[350px] md:w-[450px] p-8 rounded-3xl bg-black border border-white/5 hover:border-luxury-gold/30 transition-all group relative shrink-0">
                            <Quote className="absolute top-6 right-6 text-white/5 group-hover:text-luxury-gold/20 transition-colors w-16 h-16" />
                            <div className="flex gap-1 mb-6">
                                {[...Array(review.rating)].map((_, j) => (
                                    <Star key={j} size={16} className="fill-luxury-gold text-luxury-gold" />
                                ))}
                            </div>
                            <p className="text-gray-300 text-lg leading-relaxed mb-8 whitespace-normal font-inter italic">
                                "{review.text}"
                            </p>
                            <div className="flex justify-between items-end border-t border-white/10 pt-4 mt-auto">
                                <h4 className="text-white font-bold tracking-wider uppercase text-sm">{review.name}</h4>
                                <span className="text-gray-600 text-xs">{review.date}</span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
