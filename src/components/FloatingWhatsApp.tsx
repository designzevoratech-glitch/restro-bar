"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
    const phoneNumber = "919876543210";
    const message = "Hello! I would like to inquire about a table reservation at The Royal India.";

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:-rotate-6 active:scale-95 group"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={32} />
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
                Chat with us
            </span>
        </a>
    );
};

export default FloatingWhatsApp;
