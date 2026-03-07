"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, MenuItem } from "@/lib/supabase";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const categories = ["Starters", "Main Course", "Cocktails", "Mocktails", "Desserts"];

// Mock data for demo if Supabase isn't connected
const mockMenuItems: MenuItem[] = [
    { id: "1", name: "Paneer Tikka Angare", description: "Clay oven roasted cottage cheese with spicy marinade.", price: "₹450", category: "Starters", image_url: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80", is_available: true },
    { id: "2", name: "Royal Butter Chicken", description: "Classic tomato gravy with tandoori chicken chunks.", price: "₹650", category: "Main Course", image_url: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80", is_available: true },
    { id: "3", name: "Gold Leaf Martini", description: "Premium gin with edible 24k gold leaf garnish.", price: "₹850", category: "Cocktails", image_url: "/menu_cocktail.png", is_available: true },
    { id: "4", name: "Blackberry Sensation", description: "Fresh blackberries with lime and sparkling water.", price: "₹350", category: "Mocktails", image_url: "https://images.unsplash.com/photo-1513558116341-75f11245ff11?auto=format&fit=crop&w=800&q=80", is_available: true },
    { id: "5", name: "Saffron Kulfi", description: "Traditional frozen dessert with nuts and saffron.", price: "₹250", category: "Desserts", image_url: "https://images.unsplash.com/photo-1579954115545-a95591f28be0?auto=format&fit=crop&w=800&q=80", is_available: true },
];

export default function MenuPage() {
    const [items, setItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState("Starters");

    useEffect(() => {
        async function fetchMenu() {
            try {
                const { data, error } = await supabase
                    .from("menu_items")
                    .select("*")
                    .eq("is_available", true);

                if (error || !data || data.length === 0) {
                    setItems(mockMenuItems);
                } else {
                    setItems(data);
                }
            } catch (err) {
                setItems(mockMenuItems);
            } finally {
                setLoading(false);
            }
        }
        fetchMenu();
    }, []);

    const filteredItems = items.filter(item => item.category === activeCategory);

    return (
        <main className="min-h-screen bg-black pt-32 pb-24">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <header className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
                    >
                        Culinary Excellence
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-playfair font-bold text-white mb-8"
                    >
                        Our <span className="gold-gradient">Signature Menu</span>
                    </motion.h1>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-12 border-b border-white/5 pb-8">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-4 py-2 text-sm uppercase tracking-widest transition-all duration-300 relative",
                                    activeCategory === cat ? "text-luxury-gold" : "text-gray-500 hover:text-white"
                                )}
                            >
                                {cat}
                                {activeCategory === cat && (
                                    <motion.div
                                        layoutId="category-underline"
                                        className="absolute bottom-0 left-0 w-full h-0.5 bg-luxury-gold"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </header>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="animate-spin text-luxury-gold" size={40} />
                        <p className="text-gray-500 uppercase tracking-widest text-xs">Cooking something special...</p>
                    </div>
                ) : (
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    className="group bg-zinc-950 border border-white/5 rounded-2xl overflow-hidden hover:border-luxury-gold/20 transition-all duration-500"
                                >
                                    <div className="relative h-72 w-full overflow-hidden">
                                        <Image
                                            src={item.image_url}
                                            alt={item.name}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
                                            <span className="text-xl font-playfair font-bold text-luxury-gold">{item.price}</span>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-playfair font-bold text-white mb-2 group-hover:text-luxury-gold transition-colors">{item.name}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                                        <button className="mt-6 w-full py-3 border border-white/10 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all">
                                            Details
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </main>
    );
}
