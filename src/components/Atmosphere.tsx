"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const Atmosphere = () => {
    return (
        <section className="py-24 px-6 md:px-12 bg-black overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-luxury-gold uppercase tracking-widest text-sm font-semibold mb-4 block">
                        The Ambiance
                    </span>
                    <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8 border-l-4 border-luxury-gold pl-6">
                        A Symphony of <br />
                        <span className="gold-gradient">Gold & Shadow</span>
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                        The Royal India isn't just a place to eat—it's a destination. Our interior is meticulously
                        designed to evoke a sense of timeless luxury, where soft gold lighting meets
                        the mysterious allure of the night.
                    </p>
                    <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                        Whether you're here for an intimate dinner or a vibrant night with friends,
                        the cinematic atmosphere sets the perfect stage for unforgettable moments.
                    </p>
                    <div className="flex gap-12">
                        <div>
                            <p className="text-luxury-gold text-3xl font-playfair font-bold">50+</p>
                            <p className="text-gray-500 uppercase text-xs tracking-tighter">Premium Cocktails</p>
                        </div>
                        <div>
                            <p className="text-luxury-gold text-3xl font-playfair font-bold">120</p>
                            <p className="text-gray-500 uppercase text-xs tracking-tighter">Guest Capacity</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden group"
                >
                    <Image
                        src="/atmosphere.png"
                        alt="Restaurant Atmosphere"
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </motion.div>
            </div>
        </section>
    );
};

export default Atmosphere;
