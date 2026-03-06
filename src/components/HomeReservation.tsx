"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Clock, CheckCircle2, Loader2 } from "lucide-react";

export default function HomeReservation() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        guests: "2",
        date: "",
        time: "19:00",
        special_requests: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSuccess(true);
            setIsSubmitting(false);
        }, 1500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section className="py-24 bg-zinc-950 border-t border-white/5 relative z-20 overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-5/12"
                    >
                        <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
                            Secure Your Spot
                        </span>
                        <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-6">
                            Reserve Your <span className="gold-gradient">Table</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-md">
                            Experience an unforgettable evening of culinary mastery and vibrant nightlife.
                            Book your table now to avoid disappointment.
                        </p>
                        <div className="flex flex-col gap-4 text-gray-500 font-inter border-l-2 border-luxury-gold/30 pl-6">
                            <p><strong className="text-white uppercase text-xs tracking-widest">Walk-ins:</strong> Subject to availability.</p>
                            <p><strong className="text-white uppercase text-xs tracking-widest">Large Groups (10+):</strong> Please contact us directly.</p>
                            <p><strong className="text-white uppercase text-xs tracking-widest">Dress Code:</strong> Smart Casual / Nightlife Chic.</p>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-7/12 bg-black/80 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/10 blur-[50px] rounded-full pointer-events-none" />

                        {isSuccess ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-16"
                            >
                                <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20">
                                    <CheckCircle2 className="text-green-500" size={48} />
                                </div>
                                <h3 className="text-3xl font-playfair font-bold text-white mb-4">Table Reserved!</h3>
                                <p className="text-gray-400 mb-8 max-w-sm mx-auto">
                                    We look forward to hosting you. A confirmation SMS will be sent shortly.
                                </p>
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="px-8 py-3 rounded-full border border-white/20 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all"
                                >
                                    Make Another Booking
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Name</label>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-luxury-gold focus:bg-black outline-none transition-all placeholder:text-gray-700"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Phone</label>
                                    <input
                                        required
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-luxury-gold focus:bg-black outline-none transition-all placeholder:text-gray-700"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>

                                <div className="space-y-2 relative">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                                        <input
                                            required
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-white focus:border-luxury-gold focus:bg-black outline-none transition-all [color-scheme:dark]"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Time</label>
                                    <div className="relative">
                                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                                        <select
                                            required
                                            name="time"
                                            value={formData.time}
                                            onChange={handleChange}
                                            className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-white focus:border-luxury-gold focus:bg-black outline-none transition-all appearance-none"
                                        >
                                            {["18:00", "19:00", "20:00", "21:00", "22:00"].map(t => (
                                                <option key={t} value={t} className="bg-black">{t}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Number of Guests</label>
                                    <div className="relative">
                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                                        <select
                                            required
                                            name="guests"
                                            value={formData.guests}
                                            onChange={handleChange}
                                            className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-white focus:border-luxury-gold focus:bg-black outline-none transition-all appearance-none"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                                <option key={n} value={n} className="bg-black">{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Special Request (Optional)</label>
                                    <textarea
                                        name="special_requests"
                                        value={formData.special_requests}
                                        onChange={handleChange}
                                        rows={3}
                                        placeholder="Occasion, seating preference..."
                                        className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-luxury-gold focus:bg-black outline-none transition-all placeholder:text-gray-700 resize-none"
                                    />
                                </div>

                                <div className="md:col-span-2 mt-4">
                                    <button
                                        disabled={isSubmitting}
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-luxury-gold to-yellow-600 py-5 rounded-2xl text-black font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 disabled:opacity-70 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="animate-spin" size={20} /> Processing...
                                            </>
                                        ) : (
                                            "Reserve Your Table"
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
