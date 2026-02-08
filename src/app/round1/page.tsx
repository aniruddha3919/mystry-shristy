"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";

export default function Round1() {
    const [chanachur, setChanachur] = useState<string[]>(Array(9).fill(""));
    const [khabi, setKhabi] = useState<string[]>(Array(5).fill(""));
    const [naki, setNaki] = useState<string[]>(Array(4).fill(""));

    const [isAllCorrect, setIsAllCorrect] = useState(false);

    const chanachurRefs = useRef<(HTMLInputElement | null)[]>([]);
    const khabiRefs = useRef<(HTMLInputElement | null)[]>([]);
    const nakiRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        const cCorrect = chanachur.join("").toUpperCase() === "CHANACHUR";
        const kCorrect = khabi.join("").toUpperCase() === "KHABI";
        const nCorrect = naki.join("").toUpperCase() === "NAKI";

        const allCorrect = cCorrect && kCorrect && nCorrect;
        setIsAllCorrect(allCorrect);

        if (allCorrect) {
            localStorage.setItem("mystry_shristy_progress", "level2");
        }
    }, [chanachur, khabi, naki]);

    const handleInput = (
        e: React.ChangeEvent<HTMLInputElement>,
        index: number,
        values: string[],
        setValues: (val: string[]) => void,
        refs: React.MutableRefObject<(HTMLInputElement | null)[]>,
        maxLength: number
    ) => {
        const val = e.target.value.toUpperCase();
        if (val.length <= 1) {
            const newValues = [...values];
            newValues[index] = val;
            setValues(newValues);

            if (val && index < maxLength - 1) {
                refs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number,
        values: string[],
        refs: React.MutableRefObject<(HTMLInputElement | null)[]>
    ) => {
        if (e.key === "Backspace" && !values[index] && index > 0) {
            refs.current[index - 1]?.focus();
        }
    };

    const WordBlock = ({
        title,
        values,
        setValues,
        refs,
        correctWord
    }: {
        title: string,
        values: string[],
        setValues: (val: string[]) => void,
        refs: React.MutableRefObject<(HTMLInputElement | null)[]>,
        correctWord: string
    }) => {
        const isCorrect = values.join("").toUpperCase() === correctWord;
        return (
            <div className="space-y-4">
                <p className="text-secondary font-black text-sm uppercase tracking-widest">{title}</p>
                <div className="flex flex-wrap justify-center gap-2 md:gap-3 px-2">
                    {values.map((v, i) => (
                        <input
                            key={i}
                            ref={(el) => { refs.current[i] = el; }}
                            type="text"
                            maxLength={1}
                            value={v}
                            onChange={(e) => handleInput(e, i, values, setValues, refs, values.length)}
                            onKeyDown={(e) => handleKeyDown(e, i, values, refs)}
                            className={`w-10 h-14 md:w-16 md:h-24 text-2xl md:text-5xl font-black bg-white/80 border-4 ${isCorrect ? 'border-green-400' : 'border-accent'} text-primary rounded-xl md:rounded-3xl text-center focus:outline-none focus:border-primary transition-all shadow-lg md:shadow-xl shadow-primary/20 uppercase`}
                            placeholder="?"
                        />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-start p-4 md:p-6 pt-12 md:pt-20 text-center overflow-x-hidden relative font-sans">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

            <main className="relative z-10 max-w-4xl mx-auto space-y-12 md:space-y-16">
                <header className="space-y-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-primary drop-shadow-sm leading-tight italic px-2">
                        lets see how much big detective you are !!
                    </h1>
                    <div className="h-1.5 w-32 bg-accent mx-auto rounded-full" />
                </header>

                <section className="space-y-12">
                    <WordBlock
                        title="The First Clue"
                        values={chanachur}
                        setValues={setChanachur}
                        refs={chanachurRefs}
                        correctWord="CHANACHUR"
                    />
                    <WordBlock
                        title="Second Discovery"
                        values={khabi}
                        setValues={setKhabi}
                        refs={khabiRefs}
                        correctWord="KHABI"
                    />
                    <WordBlock
                        title="The Final Word"
                        values={naki}
                        setValues={setNaki}
                        refs={nakiRefs}
                        correctWord="NAKI"
                    />

                    {isAllCorrect && (
                        <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                            <div className="animate-bounce inline-block">
                                <span className="bg-green-500 text-white px-8 py-3 rounded-full font-bold text-xl shadow-lg ring-4 ring-green-200">
                                    ✨ All Mysteries Solved! Round 1 Cleared! ✨
                                </span>
                            </div>
                            <div className="pt-4">
                                <Link href="/level2">
                                    <button className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full text-2xl font-black transition-all transform hover:scale-110 active:scale-95 shadow-2xl shadow-primary/40 cursor-pointer">
                                        Go to Level 2 🚀
                                    </button>
                                </Link>
                            </div>
                        </div>
                    )}

                    <div className="bg-white/60 backdrop-blur-md p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border-2 border-accent/20 text-left space-y-4 md:space-y-6 shadow-2xl">
                        <h3 className="text-xl md:text-2xl font-bold text-primary flex items-center gap-2">
                            <span>📜</span> Game Instructions
                        </h3>
                        <div className="space-y-3 md:space-y-4 text-foreground/80 font-semibold text-base md:text-lg leading-relaxed">
                            <p className="flex gap-3">
                                <span className="text-primary italic">1.</span>
                                <span>Find words from my different social media accounts.</span>
                            </p>
                            <p className="flex gap-3">
                                <span className="text-primary italic">2.</span>
                                <span>I've hidden different characters of those words across my social media. It's not mandatory that every character will be found on every platform. Some characters maybeeee maybeee be found on the same platform!</span>
                            </p>
                            <p className="flex gap-3">
                                <span className="text-primary italic">3.</span>
                                <span>Check every comment and description of my posted contents. Look closely for hidden letters! 🕵️‍♂️</span>
                            </p>
                        </div>
                    </div>
                </section>

                <section className="space-y-6 md:space-y-8 pt-4 md:pt-8">
                    <p className="font-black text-secondary text-lg md:text-xl uppercase tracking-widest">The Hunt Begins Here:</p>
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                            className="group relative px-6 py-3 md:px-8 md:py-4 bg-white/80 hover:bg-primary hover:text-white text-primary border-4 border-primary rounded-2xl font-black transition-all hover:scale-110 active:scale-90 shadow-lg shadow-primary/20">
                            INSTAGRAM
                            <span className="absolute -top-3 -right-3 text-xl md:text-2xl group-hover:animate-bounce">📸</span>
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                            className="group relative px-6 py-3 md:px-8 md:py-4 bg-white/80 hover:bg-secondary hover:text-white text-secondary border-4 border-secondary rounded-2xl font-black transition-all hover:scale-110 active:scale-90 shadow-lg shadow-secondary/20">
                            FACEBOOK
                            <span className="absolute -top-3 -right-3 text-xl md:text-2xl group-hover:animate-bounce">👥</span>
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                            className="group relative px-8 py-4 bg-white/80 hover:bg-accent hover:text-white text-accent border-4 border-accent rounded-2xl font-black transition-all hover:scale-110 active:scale-90 shadow-lg shadow-accent/20">
                            LINKEDIN
                            <span className="absolute -top-3 -right-3 text-xl md:text-2xl group-hover:animate-bounce">👔</span>
                        </a>
                    </div>
                </section>
            </main>

            <footer className="mt-16 md:mt-24 pb-8 md:pb-12 text-foreground/40 text-xs md:text-sm font-bold tracking-widest uppercase">
                <p>© {new Date().getFullYear()} Mystry Shristy • Made with ❤️ for you</p>
            </footer>
        </div>
    );
}
