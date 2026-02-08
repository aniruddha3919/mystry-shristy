"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function Level3() {
    const [values, setValues] = useState<string[]>(Array(6).fill(""));
    const [isCorrect, setIsCorrect] = useState(false);
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    const TARGET_NUMBER = "752025";

    useEffect(() => {
        if (values.join("") === TARGET_NUMBER) {
            setIsCorrect(true);
            localStorage.setItem("mystry_shristy_progress", "prize");
        } else {
            setIsCorrect(false);
        }
    }, [values]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const val = e.target.value.replace(/[^0-9]/g, "");
        if (val.length <= 1) {
            const newValues = [...values];
            newValues[index] = val;
            setValues(newValues);

            if (val && index < 5) {
                inputs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !values[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-start p-6 pt-12 md:pt-20 text-center overflow-x-hidden relative font-sans">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" />

            <main className="relative z-10 max-w-3xl mx-auto space-y-12">
                <header className="space-y-4">
                    <h2 className="text-secondary font-black tracking-widest uppercase">Level 3: The Final Challenge</h2>
                    <h1 className="text-4xl md:text-6xl font-bold text-primary drop-shadow-sm leading-tight italic">
                        Connect the Dots
                    </h1>
                    <div className="h-1.5 w-32 bg-accent mx-auto rounded-full" />
                </header>

                {/* Puzzle Description */}
                <section className="bg-white/50 backdrop-blur-md p-8 md:p-12 rounded-[3rem] border-2 border-accent/20 shadow-2xl space-y-8">
                    <div className="space-y-4">
                        <p className="text-2xl md:text-3xl font-bold text-primary italic leading-relaxed">
                            "i gave 5 freinds something. <br />
                            add up shuffle and write the number"
                        </p>
                        <div className="inline-block bg-valentine-pink/50 px-6 py-2 rounded-full border border-primary/20">
                            <p className="text-sm font-bold text-secondary uppercase tracking-tighter">
                                💡 Hint: verry special day... something happended first time
                            </p>
                        </div>
                    </div>

                    {/* Friend Contacts Grid */}
                    <div className="pt-6 space-y-6">
                        <p className="text-lg font-black text-secondary uppercase tracking-[0.2em]">Contact the keepers of secrets:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                { name: "why why why", phone: "919862746386" },
                                { name: "No body", phone: "916291576664" },
                                { name: "Bro is alien", phone: "919903107102" },
                                { name: "XYZ developer", phone: "7603014116" },
                                { name: "Jobless banda", phone: "7450058394" },
                            ].map((friend, idx) => (
                                <a
                                    key={idx}
                                    href={friend.phone ? `https://wa.me/${friend.phone}` : "#"}
                                    target={friend.phone ? "_blank" : "_self"}
                                    rel="noopener noreferrer"
                                    className={`group flex items-center justify-between p-4 rounded-2xl border-2 transition-all hover:scale-105 active:scale-95 ${friend.phone
                                        ? "bg-white border-primary/20 hover:border-primary hover:shadow-lg shadow-primary/10"
                                        : "bg-gray-100/50 border-gray-200 cursor-not-allowed opacity-60"
                                        }`}
                                >
                                    <div className="text-left">
                                        <p className="text-xs font-black text-secondary uppercase tracking-widest">{friend.phone ? "Detective Helper" : "Hidden"}</p>
                                        <p className="text-xl font-bold text-primary">{friend.name}</p>
                                    </div>
                                    <span className="text-2xl group-hover:animate-bounce">
                                        {friend.phone ? "💬" : "🔒"}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Numeric Input Section */}
                <section className="space-y-8 md:space-y-10 pt-4 md:pt-6">
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4 px-2">
                        {values.map((v, i) => (
                            <input
                                key={i}
                                ref={(el) => { inputs.current[i] = el; }}
                                type="text"
                                pattern="[0-9]*"
                                inputMode="numeric"
                                maxLength={1}
                                value={v}
                                onChange={(e) => handleChange(e, i)}
                                onKeyDown={(e) => handleKeyDown(e, i)}
                                className={`w-10 h-14 sm:w-12 sm:h-16 md:w-20 md:h-28 text-2xl sm:text-3xl md:text-6xl font-black bg-white/80 border-4 ${isCorrect ? 'border-green-400' : 'border-accent'} text-primary rounded-xl sm:rounded-2xl md:rounded-[2rem] text-center focus:outline-none focus:border-primary transition-all shadow-xl shadow-primary/20`}
                                placeholder="•"
                            />
                        ))}
                    </div>

                    {isCorrect && (
                        <div className="pt-8 animate-in zoom-in duration-500">
                            <div className="bg-white p-1 rounded-[3rem] shadow-[0_20px_60px_rgba(255,77,109,0.3)] border-4 border-primary/20">
                                <div className="bg-gradient-to-br from-primary to-secondary p-10 rounded-[2.8rem] text-white">
                                    <h3 className="text-4xl font-black mb-4 animate-bounce">YOU CRACKED IT! 🎊</h3>
                                    <p className="text-xl font-bold opacity-90 mb-8">
                                        The final mystery is solved. Your prize is waiting for you!
                                    </p>

                                    <Link href="/prize">
                                        <button className="bg-white text-primary px-12 py-5 rounded-full text-2xl font-black hover:scale-110 transition-transform active:scale-95 shadow-2xl cursor-pointer">
                                            Collect your Prize! 🎁
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
            </main>

            <footer className="mt-20 pb-12 text-foreground/40 text-sm font-bold tracking-widest uppercase">
                <p>© {new Date().getFullYear()} Mystry Shristy • Almost there!</p>
            </footer>
        </div>
    );
}
