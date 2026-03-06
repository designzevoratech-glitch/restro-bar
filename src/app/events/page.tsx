"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Music, Ticket } from "lucide-react";
import Link from "next/link";
import { supabase, Event } from "@/lib/supabase";
import Image from "next/image";

const mockEvents: Event[] = [
    {
        id: "1",
        title: "Golden Beats Night with DJ Zedd",
        date: "March 15, 2026",
        time: "9:00 PM onwards",
        description: "An immersive experience of deep house and electronic beats in our premium gold-themed lounge.",
        image_url: "/event_dj.png"
    },
    {
        id: "2",
        title: "Sufi & Sips: Live Music Evening",
        date: "March 22, 2026",
        time: "8:00 PM onwards",
        description: "Experience the soulful journey of traditional Sufi music paired with our signature North Indian appetizers.",
        image_url: "/event_night.png"
    }
];

export default function EventsPage() {
    const [events, setEvents] = useState<Event[]>([]);

    useEffect(() => {
        async function fetchEvents() {
            const { data } = await supabase.from("events").select("*");
            if (data && data.length > 0) {
                setEvents(data);
            } else {
                setEvents(mockEvents);
            }
        }
        fetchEvents();
    }, []);

    return (
        <main className="min-h-screen bg-black pt-32 pb-24">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <header className="mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
                    >
                        Vibrant Nights
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-8xl font-playfair font-bold text-white mb-8"
                    >
                        Upcoming <br /><span className="gold-gradient">Events</span>
                    </motion.h1>
                    <p className="text-gray-400 max-w-2xl text-lg">
                        From electrifying DJ sets to soul-stirring live performances,
                        stay updated with the most exclusive nights in town.
                    </p>
                </header>

                <div className="grid grid-cols-1 gap-16">
                    {events.map((event, i) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group flex flex-col lg:flex-row gap-12 items-center bg-zinc-950/30 border border-white/5 p-8 rounded-[40px] hover:border-luxury-gold/20 transition-all duration-700"
                        >
                            <div className="w-full lg:w-1/2 h-[400px] relative rounded-[30px] overflow-hidden">
                                <Image
                                    src={event.image_url}
                                    alt={event.title}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute top-6 left-6 bg-luxury-gold text-black px-6 py-2 rounded-full font-bold uppercase tracking-widest text-xs">
                                    Trending
                                </div>
                            </div>

                            <div className="w-full lg:w-1/2">
                                <div className="flex flex-wrap gap-6 mb-8 text-gray-400 text-sm">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={18} className="text-luxury-gold" />
                                        <span>{event.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock size={18} className="text-luxury-gold" />
                                        <span>{event.time}</span>
                                    </div>
                                </div>

                                <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-6 group-hover:text-luxury-gold transition-colors duration-500">
                                    {event.title}
                                </h2>

                                <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-xl">
                                    {event.description}
                                </p>

                                <div className="flex flex-wrap gap-4">
                                    <Link
                                        href="/reservations"
                                        className="gold-button px-10 py-4 rounded-full text-black font-bold uppercase tracking-widest text-sm flex items-center gap-2"
                                    >
                                        <Ticket size={18} /> Book Tickets
                                    </Link>
                                    <button className="px-10 py-4 rounded-full border border-white/10 text-white font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
