"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import {
    BarChart,
    Settings,
    Utensils,
    Calendar,
    Clock,
    Plus,
    Trash2,
    Edit2,
    ChevronRight,
    CheckCircle2,
    X,
    Lock,
    Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
    { id: "overview", label: "Overview", icon: BarChart },
    { id: "menu", label: "Menu", icon: Utensils },
    { id: "events", label: "Events", icon: Calendar },
    { id: "reservations", label: "Reservations", icon: Clock },
];

export default function AdminDashboard() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");
    const [password, setPassword] = useState("");
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoggingIn(true);
        // Dummy login for demo
        setTimeout(() => {
            if (password === "admin123") {
                setIsLoggedIn(true);
            } else {
                alert("Invalid Password!");
            }
            setIsLoggingIn(false);
        }, 1000);
    };

    if (!isLoggedIn) {
        return (
            <main className="min-h-screen bg-black flex items-center justify-center px-6">
                <div className="max-w-md w-full bg-zinc-950 border border-white/10 p-10 rounded-[30px] shadow-2xl">
                    <div className="w-16 h-16 bg-luxury-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
                        <Lock className="text-luxury-gold" size={32} />
                    </div>
                    <h1 className="text-3xl font-playfair font-bold text-center text-white mb-2">Admin Portal</h1>
                    <p className="text-gray-500 text-center mb-8 uppercase text-xs tracking-widest">The Royal India</p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-3 block">Access Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white focus:border-luxury-gold outline-none transition-colors"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="w-full gold-button py-4 rounded-xl text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                        >
                            {isLoggingIn ? <Loader2 className="animate-spin" size={18} /> : "Enter Dashboard"}
                        </button>
                    </form>
                    <p className="text-center text-gray-600 text-xs mt-8 italic font-inter">Demo password: admin123</p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-black">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">

                {/* Sidebar */}
                <aside className="lg:col-span-2 bg-zinc-950 border-r border-white/5 p-8 flex flex-col">
                    <div className="text-xl font-playfair font-bold text-white mb-12 flex items-center gap-2">
                        THE ROYAL <span className="text-luxury-gold">ADMIN</span>
                    </div>

                    <nav className="space-y-2 flex-grow">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full flex items-center gap-4 px-4 py-4 rounded-xl text-sm font-bold tracking-widest uppercase transition-all duration-300",
                                    activeTab === tab.id
                                        ? "bg-luxury-gold text-black"
                                        : "text-gray-500 hover:text-white"
                                )}
                            >
                                <tab.icon size={20} />
                                {tab.label}
                            </button>
                        ))}
                    </nav>

                    <button
                        onClick={() => setIsLoggedIn(false)}
                        className="flex items-center gap-4 px-4 py-4 rounded-xl text-sm font-bold uppercase text-red-500 hover:bg-red-500/10 transition-all"
                    >
                        <X size={20} /> Logout
                    </button>
                </aside>

                {/* Content Area */}
                <div className="lg:col-span-10 p-8 md:p-12">
                    <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                        <div>
                            <h1 className="text-4xl font-playfair font-bold text-white mb-2 capitalize">{activeTab}</h1>
                            <p className="text-gray-500 text-sm">Dashboard / {activeTab}</p>
                        </div>
                        {activeTab !== "overview" && (
                            <button className="gold-button px-6 py-3 rounded-full text-black font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                                <Plus size={18} /> Add New {activeTab === "menu" ? "Item" : activeTab === "events" ? "Event" : "Booking"}
                            </button>
                        )}
                    </header>

                    <div className="grid grid-cols-1 gap-8">
                        {activeTab === "overview" && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { label: "Today's Revenue", value: "₹45,210", color: "text-green-500" },
                                    { label: "Pending Reservations", value: "12", color: "text-luxury-gold" },
                                    { label: "Active Events", value: "3", color: "text-blue-500" },
                                ].map((stat, i) => (
                                    <div key={i} className="bg-zinc-950 border border-white/5 p-8 rounded-3xl">
                                        <p className="text-gray-500 uppercase text-xs font-bold tracking-[0.2em] mb-4">{stat.label}</p>
                                        <h3 className={cn("text-4xl font-playfair font-bold", stat.color)}>{stat.value}</h3>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === "menu" && (
                            <div className="bg-zinc-950 border border-white/5 rounded-3xl overflow-hidden">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-widest">
                                            <th className="px-6 py-4 font-bold">Item Name</th>
                                            <th className="px-6 py-4 font-bold">Category</th>
                                            <th className="px-6 py-4 font-bold">Price</th>
                                            <th className="px-6 py-4 font-bold">Status</th>
                                            <th className="px-6 py-4 font-bold text-right text-gray-600">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {[
                                            { name: "Royal Butter Chicken", cat: "Main Course", price: "₹850", status: "Available" },
                                            { name: "Dal Makhani Bukara", cat: "Main Course", price: "₹650", status: "Available" },
                                            { name: "Saffron Martini", cat: "Cocktails", price: "₹950", status: "Out of Stock" },
                                        ].map((item, i) => (
                                            <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                                                <td className="px-6 py-6 font-bold text-white">{item.name}</td>
                                                <td className="px-6 py-6 text-gray-500 text-sm">{item.cat}</td>
                                                <td className="px-6 py-6 text-luxury-gold font-bold">{item.price}</td>
                                                <td className="px-6 py-6 font-bold">
                                                    <span className={cn(
                                                        "px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter",
                                                        item.status === "Available" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                                                    )}>{item.status}</span>
                                                </td>
                                                <td className="px-6 py-6 text-right">
                                                    <div className="flex justify-end gap-3 text-gray-500">
                                                        <button className="hover:text-luxury-gold"><Edit2 size={16} /></button>
                                                        <button className="hover:text-red-500"><Trash2 size={16} /></button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === "reservations" && (
                            <div className="bg-zinc-950 border border-white/5 rounded-3xl overflow-hidden">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-widest">
                                            <th className="px-6 py-4 font-bold">Guest</th>
                                            <th className="px-6 py-4 font-bold">Guests</th>
                                            <th className="px-6 py-4 font-bold">Date & Time</th>
                                            <th className="px-6 py-4 font-bold text-right text-gray-600">Confirm</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {[
                                            { name: "Rahul Sharma", guests: 4, datetime: "March 07, 2026 @ 8:00 PM" },
                                            { name: "Priya Gupta", guests: 2, datetime: "March 07, 2026 @ 9:30 PM" },
                                        ].map((item, i) => (
                                            <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                                                <td className="px-6 py-6 font-bold text-white">{item.name}</td>
                                                <td className="px-6 py-6 text-gray-500">{item.guests}</td>
                                                <td className="px-6 py-6 text-white text-sm font-bold">{item.datetime}</td>
                                                <td className="px-6 py-6 text-right">
                                                    <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-black transition-all ml-auto">
                                                        <CheckCircle2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
