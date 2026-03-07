"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black pt-32 pb-24">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

                    {/* Contact Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
                            Connect With Us
                        </span>
                        <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-8">
                            Let's Start a <br /><span className="gold-gradient">Conversation</span>
                        </h1>

                        <div className="space-y-12 mt-16">
                            <div className="flex gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                                    <MapPin size={24} className="text-luxury-gold" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Our Location</h4>
                                    <p className="text-gray-400 font-inter">123 Elite Street, Luxury District, New Delhi, India 110001</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                                    <Phone size={24} className="text-luxury-gold" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Reservations</h4>
                                    <p className="text-gray-400 font-inter">+91 98765 43210</p>
                                    <p className="text-gray-400 font-inter">+91 11-2345678</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                                    <Clock size={24} className="text-luxury-gold" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Opening Hours</h4>
                                    <p className="text-gray-400 font-inter">Daily: 12:00 PM – 12:00 AM</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-16">
                            {[
                                { Icon: Instagram, href: "https://instagram.com" },
                                { Icon: Facebook, href: "https://facebook.com" },
                                { Icon: Twitter, href: "https://twitter.com" }
                            ].map(({ Icon, href }, i) => (
                                <a key={i} href={href} target="_blank" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="bg-zinc-950/50 backdrop-blur-xl border border-white/10 p-10 rounded-[40px] shadow-2xl"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Name</label>
                                    <input type="text" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-luxury-gold outline-none transition-all" placeholder="Your Name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Email</label>
                                    <input type="email" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-luxury-gold outline-none transition-all" placeholder="Your Email" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Subject</label>
                                <input type="text" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-luxury-gold outline-none transition-all" placeholder="How can we help?" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Message</label>
                                <textarea rows={5} className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-luxury-gold outline-none transition-all resize-none" placeholder="Your message here..."></textarea>
                            </div>

                            <button className="w-full gold-button py-5 rounded-2xl text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3">
                                <Send size={18} /> Send Message
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </main>
    );
}
