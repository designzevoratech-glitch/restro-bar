"use client";

import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AnnouncementPopup from "@/components/AnnouncementPopup";
import Lenis from "lenis";
import { MoveRight, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

const Highlights = dynamic(() => import("@/components/Highlights"));
const Atmosphere = dynamic(() => import("@/components/Atmosphere"));
const HomeEvents = dynamic(() => import("@/components/HomeEvents"));
const HomeGallery = dynamic(() => import("@/components/HomeGallery"));
const Reviews = dynamic(() => import("@/components/Reviews"));
const HomeReservation = dynamic(() => import("@/components/HomeReservation"));
const HomeContact = dynamic(() => import("@/components/HomeContact"));

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <main className="min-h-screen bg-luxury-black overflow-hidden relative">
      <AnnouncementPopup />
      <Navbar />

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Restaurant Highlights */}
      <Highlights />

      {/* 3. Signature Menu Preview Section */}
      <section className="py-24 px-6 md:px-12 bg-zinc-950 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
                Taste of Royalty
              </span>
              <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white">
                Signature <span className="gold-gradient">Menu</span>
              </h2>
            </motion.div>
            <Link
              href="/menu"
              className="flex items-center gap-2 text-luxury-gold hover:gap-4 transition-all duration-300 uppercase tracking-widest text-sm font-bold"
            >
              View Full Menu <MoveRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Royal Butter Chicken", price: "₹650", cat: "Main Course", desc: "Tender chicken in a rich, creamy tomato gravy with authentic spices.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80" },
              { name: "Saffron Galouti Kebab", price: "₹550", cat: "Starters", desc: "Melt-in-mouth minced lamb kebabs infused with saffron and royal spices.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80" },
              { name: "Signature Gold Martini", price: "₹450", cat: "Cocktails", desc: "A cinematic blend of premium gin, vermouth, and hickory wood smoke.", img: "/menu_cocktail.png" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative bg-black border border-white/5 rounded-[30px] p-6 hover:border-luxury-gold/30 transition-all duration-500 overflow-hidden"
              >
                <div className="h-64 mb-6 rounded-2xl overflow-hidden relative cursor-crosshair">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest text-gray-300">
                    {item.cat}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-luxury-gold px-4 py-2 rounded-xl text-black font-bold shadow-xl">
                    {item.price}
                  </div>
                </div>
                <h3 className="text-2xl font-playfair font-bold text-white mb-3 group-hover:text-luxury-gold transition-colors">{item.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-inter">{item.desc}</p>
                <Link href="/menu" className="w-full py-3 border border-white/10 rounded-full text-xs uppercase tracking-widest font-bold text-center block hover:bg-white hover:text-black hover:border-white transition-all">
                  Details
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Atmosphere Section */}
      <Atmosphere />

      {/* 5. Events & Promotions */}
      <HomeEvents />

      {/* 6. Photo Gallery */}
      <HomeGallery />

      {/* 7. Customer Reviews */}
      <Reviews />

      {/* 8. Reservation Section */}
      <HomeReservation />

      {/* 9. Location & Contact */}
      <HomeContact />

      {/* Footer */}
      <footer className="bg-black pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-playfair font-bold text-white mb-6">
              THE ROYAL <span className="text-luxury-gold">INDIA</span>
            </h2>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              Experience the cinematic storytelling of North Indian cuisine.
              Where every dish tells a tale of royalty and every sip is a memory.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: "https://instagram.com" },
                { Icon: Facebook, href: "https://facebook.com" },
                { Icon: Twitter, href: "https://twitter.com" }
              ].map(({ Icon, href }, i) => (
                <Link key={i} href={href} target="_blank" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-luxury-gold hover:border-luxury-gold transition-all">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link href="/menu" className="hover:text-luxury-gold transition-colors">Menu</Link></li>
              <li><Link href="/reservations" className="hover:text-luxury-gold transition-colors">Reservations</Link></li>
              <li><Link href="/events" className="hover:text-luxury-gold transition-colors">Private Events</Link></li>
              <li><Link href="/contact" className="hover:text-luxury-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-luxury-gold shrink-0" />
                <span>123 Elite Street, Luxury District,<br />New Delhi, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-luxury-gold" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-luxury-gold" />
                <span>royalty@restrobar.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6 text-gray-600 text-xs uppercase tracking-widest">
          <p>© 2026 THE ROYAL INDIA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
