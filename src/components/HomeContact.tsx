"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function HomeContact() {
    return (
        <section className="py-24 bg-black border-t border-white/5 relative z-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
                            Find Us
                        </span>
                        <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-8">
                            Location & <span className="gold-gradient">Contact</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-12 leading-relaxed max-w-md">
                            Step into luxury at the heart of the city. Join us for a monumental evening of fine dining and unforgettable nightlife.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                                    <MapPin size={20} className="text-luxury-gold" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-1">Our Location</h4>
                                    <p className="text-gray-400 font-inter text-sm md:text-base">123 Elite Street, Luxury District<br />New Delhi, India 110001</p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                                    <Phone size={20} className="text-luxury-gold" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-1">Reservations</h4>
                                    <p className="text-gray-400 font-inter text-sm md:text-base">+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-start">
                                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                                    <Clock size={20} className="text-luxury-gold" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-1">Opening Hours</h4>
                                    <p className="text-gray-400 font-inter text-sm md:text-base">Mon - Sun: 12:00 PM – 1:00 AM<br /><span className="text-luxury-gold italic">Happy Hours: 4 PM - 7 PM</span></p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full h-[500px] rounded-3xl overflow-hidden border border-white/10 relative shadow-[0_0_30px_rgba(212,175,55,0.05)]"
                    >
                        {/* Embedded Google Map */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112061.09262729559!2d77.15873755!3d28.6289016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1716304543166!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale-[0.8] invert-[0.9] contrast-[1.2] opacity-80 transition-all duration-700 hover:grayscale-0 hover:invert-0 hover:opacity-100"
                        />
                        <div className="absolute inset-0 pointer-events-none rounded-3xl border border-white/10" />

                        {/* Overlay hint */}
                        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full border border-luxury-gold/30 text-xs font-bold uppercase tracking-widest text-luxury-gold pointer-events-none animate-pulse">
                            Interactive Map
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
