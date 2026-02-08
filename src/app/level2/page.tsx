"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Level2() {
    const [part1, setPart1] = useState("");
    const [part3, setPart3] = useState("");
    const [isCorrect, setIsCorrect] = useState(false);

    // Validation: St. John’s Church
    // Using .trim() and case-insensitive check
    useEffect(() => {
        const p1 = part1.trim().toLowerCase();
        const p3 = part3.trim().toLowerCase();

        // Check for "St." or "St" and "Church"
        const correct = (p1 === "st." || p1 === "st") && p3 === "church";
        setIsCorrect(correct);

        if (correct) {
            localStorage.setItem("mystry_shristy_progress", "level3");
        }
    }, [part1, part3]);

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-start p-6 pt-12 md:pt-20 text-center overflow-x-hidden relative font-sans">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" />

            <main className="relative z-10 max-w-3xl mx-auto space-y-12">
                <header className="space-y-4">
                    <h2 className="text-secondary font-black tracking-widest uppercase">Level 2</h2>
                    <h1 className="text-4xl md:text-6xl font-bold text-primary drop-shadow-sm leading-tight italic">
                        Solve the Riddle
                    </h1>
                    <div className="h-1.5 w-32 bg-accent mx-auto rounded-full" />
                </header>

                {/* The Riddle Section */}
                <section className="bg-white/40 backdrop-blur-md p-8 md:p-12 rounded-[3rem] border-2 border-accent/20 shadow-2xl relative">
                    {/* <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-5xl">📜</span> */}
                    <div className="space-y-4 text-xl md:text-2xl font-medium text-foreground/90 italic leading-relaxed">
                        <p>"Where old stones whisper stories older than time,</p>
                        <p>And quiet prayers rise without a rhyme,</p>
                        <p>Two hearts once sat where heaven feels near,</p>
                        <p>Sharing words only souls could hear.</p>
                        <p>Find the place where faith and our memories appear."</p>
                    </div>
                </section>

                {/* Input Puzzle Section */}
                <section className="space-y-8 pt-6">
                    <p className="text-lg font-bold text-secondary uppercase tracking-widest">Complete the Name:</p>

                    <div className="flex flex-wrap items-center justify-center gap-4 text-3xl md:text-5xl font-black text-primary">
                        {/* Input 1 for "St." */}
                        <input
                            type="text"
                            value={part1}
                            onChange={(e) => setPart1(e.target.value)}
                            placeholder=".."
                            className={`w-24 md:w-32 bg-white/80 border-4 ${isCorrect ? 'border-green-400' : 'border-accent'} rounded-2xl md:rounded-3xl px-4 py-2 text-center focus:outline-none focus:border-primary transition-all shadow-xl shadow-primary/10`}
                        />

                        <span className="text-secondary drop-shadow-md">John’s</span>

                        {/* Input 3 for "Church" */}
                        <input
                            type="text"
                            value={part3}
                            onChange={(e) => setPart3(e.target.value)}
                            placeholder="......"
                            className={`w-48 md:w-64 bg-white/80 border-4 ${isCorrect ? 'border-green-400' : 'border-accent'} rounded-2xl md:rounded-3xl px-4 py-2 text-center focus:outline-none focus:border-primary transition-all shadow-xl shadow-primary/10`}
                        />
                    </div>

                    {isCorrect && (
                        <div className="pt-8 animate-in slide-in-from-bottom duration-700">
                            <div className="bg-green-500 text-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(34,197,94,0.3)] border-4 border-green-200">
                                <h3 className="text-3xl font-black mb-2">OMG You have a brainnnnnn i thought you dont have ❤️</h3>
                                <p className="text-lg font-bold opacity-90">St. John’s Church — a place etched in our story forever.</p>

                                {/* Future level or final message link can go here */}
                                <div className="mt-8">
                                    <Link href="/level3">
                                        <button className="bg-white text-green-600 px-10 py-4 rounded-full text-xl font-black hover:scale-110 transition-transform active:scale-95 shadow-lg">
                                            Level 3🌹
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
            </main>

            <footer className="mt-20 pb-12 text-foreground/40 text-sm font-bold tracking-widest uppercase">
                <p>© {new Date().getFullYear()} Mystry Shristy • A Story of Us</p>
            </footer>
        </div>
    );
}
