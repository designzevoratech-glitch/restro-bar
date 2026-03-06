"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Martini, UtensilsCrossed, Music, CloudMoon, Radio } from "lucide-react";

const features = [
    {
        icon: Martini,
        title: "Signature Cocktails",
        description: "Expertly crafted premium spirits infused with unique global flavors.",
    },
    {
        icon: UtensilsCrossed,
        title: "Gourmet Dining",
        description: "An extraordinary culinary journey curated by our master chefs.",
    },
    {
        icon: Music,
        title: "Live Music Nights",
        description: "Soul-stirring performances by acclaimed local and international artists.",
    },
    {
        icon: CloudMoon,
        title: "Rooftop Ambience",
        description: "Dine under the stars with breathtaking panoramic city views.",
    },
    {
        icon: Radio,
        title: "Weekend DJ Events",
        description: "High-energy beats and exclusive tracks setting the dancefloor ablaze.",
    },
];

const Highlights = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 bg-[#0a0a0a] border-t border-white/5 relative z-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="group relative bg-black/50 backdrop-blur-md p-8 rounded-3xl border border-white/5 hover:border-luxury-gold/50 hover:bg-zinc-900/50 transition-all duration-500 overflow-hidden cursor-crosshair h-full flex flex-col items-start"
                        >
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-luxury-gold/0 via-luxury-gold/0 to-luxury-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="w-16 h-16 bg-zinc-950 border border-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                                <feature.icon className="text-luxury-gold" size={28} />
                            </div>

                            <h3 className="text-xl font-playfair font-bold text-white mb-3 group-hover:text-luxury-gold transition-colors duration-300">
                                {feature.title}
                            </h3>

                            <p className="text-gray-400 text-sm leading-relaxed font-inter line-clamp-3">
                                {feature.description}
                            </p>

                            {/* Decorative line */}
                            <div className="w-0 h-[2px] bg-luxury-gold mt-6 group-hover:w-full transition-all duration-700 ease-in-out" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Highlights;
