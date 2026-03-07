"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const events = [
    {
        title: "Friday DJ Night",
        date: "Every Friday",
        time: "9:00 PM - 2:00 AM",
        description: "Kick off the weekend with top house and techno DJs spinning exclusive sets.",
        img: "/event_dj.png"
    },
    {
        title: "Saturday Live Band",
        date: "Every Saturday",
        time: "8:00 PM - Midnight",
        description: "Enjoy soulful acoustic performances while sipping our signature cocktails.",
        img: "/event_night.png"
    },
    {
        title: "Sunday Ladies Night",
        date: "Every Sunday",
        time: "7:00 PM - 11:00 PM",
        description: "Complimentary cocktails for ladies and special discounts on our gourmet menu.",
        img: "/menu_cocktail.png"
    },
    {
        title: "Happy Hour Specials",
        date: "Mon - Thu",
        time: "4:00 PM - 7:00 PM",
        description: "50% off select handcrafted cocktails and premium bar bites.",
        img: "/gallery_2.png"
    }
];

const HomeEvents = () => {
    return (
        <section className="py-24 bg-black border-t border-white/5 relative z-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
                            Vibrant Nights
                        </span>
                        <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white">
                            Events & <span className="gold-gradient">Promotions</span>
                        </h2>
                    </motion.div>
                    <Link
                        href="/events"
                        className="group flex items-center gap-2 text-luxury-gold uppercase tracking-widest text-sm font-bold transition-all duration-300"
                    >
                        View All Events <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {events.map((event, i) => (
                        <Link href="/events" key={i} className="block h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="group bg-zinc-950/50 border border-white/10 rounded-3xl overflow-hidden hover:border-luxury-gold/40 transition-all duration-500 flex flex-col h-full cursor-pointer relative"
                            >
                                <div className="h-48 relative overflow-hidden w-full">
                                    <Image
                                        src={event.img}
                                        alt={event.title}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 25vw"
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                </div>

                                <div className="p-6 flex-grow flex flex-col justify-between z-10 -mt-10">
                                    <div className="mb-4 flex justify-between items-center text-xs font-bold uppercase tracking-widest text-luxury-gold bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full inline-flex self-start border border-luxury-gold/20">
                                        {event.date}
                                    </div>

                                    <h3 className="text-2xl font-playfair font-bold text-white mb-2 group-hover:text-luxury-gold transition-colors">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-grow">
                                        {event.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest font-bold">
                                        <Clock size={14} className="text-luxury-gold" /> {event.time}
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HomeEvents;
