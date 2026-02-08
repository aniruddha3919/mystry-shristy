"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [progress, setProgress] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("mystry_shristy_progress");
    setProgress(saved);
  }, []);

  const getResumeLink = () => {
    switch (progress) {
      case "level2": return "/level2";
      case "level3": return "/level3";
      case "prize": return "/prize";
      default: return "/round1";
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center overflow-hidden relative">
      {/* Decorative hearts or background elements could be added here */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-bounce" />

      <main className="relative z-10 max-w-4xl mx-auto space-y-12">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-primary drop-shadow-sm">
            Crack and Win me <br />
            <span className="text-secondary">for 1 year</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 font-medium italic">
            A special challenge just for you ❤️
          </p>
        </div>

        <div className="pt-8">
          <Link href={getResumeLink()}>
            <button className="bg-primary hover:bg-primary-dark text-white px-12 py-5 rounded-full text-2xl font-bold transition-all transform hover:scale-110 active:scale-95 shadow-2xl shadow-primary/30 cursor-pointer">
              {progress ? "resume the game" : "start the game"}
            </button>
          </Link>
        </div>
      </main>

      <footer className="absolute bottom-8 text-foreground/40 text-sm">
        <p>© {new Date().getFullYear()} Mystry Shristy. Handmade with love.</p>
      </footer>
    </div>
  );
}
