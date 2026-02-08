"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function PrizeScreen() {
    const WHATSAPP_NUMBER = "+919831209756";
    const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}`;

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center overflow-x-hidden relative font-sans">
            {/* Confetti-like decorative elements */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-bounce" />
            <div className="absolute top-20 right-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 left-1/2 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

            <main className="relative z-10 max-w-2xl mx-auto space-y-10">
                <header className="space-y-4">
                    <div className="inline-block animate-tada">
                        <span className="text-6xl md:text-8xl">👑</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-primary drop-shadow-lg leading-tight">
                        You Won Me for 1 year Subscription!!! hohohohoho!
                    </h1>
                    <p className="text-xl md:text-2xl font-bold text-secondary italic">
                        Gift deeeeeeeeeeeeee.
                    </p>
                </header>

                {/* Photo Container */}
                <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-[3.5rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative bg-white p-4 rounded-[3rem] shadow-2xl border-4 border-valentine-pink">
                        <div className="w-full aspect-[4/5] md:aspect-square bg-valentine-pink rounded-[2.5rem] flex items-center justify-center overflow-hidden border-2 border-primary/10">
                            {/* This is where the user's photo goes. Using a descriptive placeholder for now. */}
                            <div className="text-center p-8 space-y-4">
                                <span className="text-6xl">📸</span>
                                <p className="text-primary font-black text-xl uppercase tracking-widest">Your Prize Awaits</p>
                                <p className="text-foreground/60 font-medium">Click below to claim it!</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                <div className="pt-6">
                    <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center gap-4 bg-[#25D366] hover:bg-[#128C7E] text-white px-10 py-5 rounded-full text-2xl font-black transition-all transform hover:scale-110 active:scale-95 shadow-[0_20px_50px_rgba(37,211,102,0.4)] cursor-pointer"
                    >
                        <span>Talk to me on WhatsApp</span>
                        <span className="bg-white/20 p-2 rounded-full group-hover:rotate-12 transition-transform">
                            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                        </span>
                    </a>
                    <p className="mt-6 text-foreground/40 font-bold uppercase tracking-widest text-sm">
                        Ready whenever you are 💖
                    </p>
                </div>
            </main>

            <footer className="mt-20 pb-12 text-foreground/20 text-xs font-black uppercase tracking-[0.3em]">
                <p>Mystry Shristy • Created with infinite love</p>
            </footer>

            {/* Tailwind Custom Animations can be added in globals.css if needed, 
          but utilizing standard pulse/bounce for now */}
            <style jsx global>{`
        @keyframes tada {
          0% { transform: scale(1); }
          10%, 20% { transform: scale(0.9) rotate(-3deg); }
          30%, 50%, 70%, 90% { transform: scale(1.1) rotate(3deg); }
          40%, 60%, 80% { transform: scale(1.1) rotate(-3deg); }
          100% { transform: scale(1) rotate(0); }
        }
        .animate-tada {
          animation: tada 1s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
}
