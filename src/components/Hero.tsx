"use client";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background blobs */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                    Create <span className="gradient-text">Magic</span> With <br />
                    Experience Design
                </h1>
                <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10">
                    Transform your digital presence with Mystry Shristy. We build high-performance,
                    aesthetically stunning web applications that captivate and convert.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-1">
                        Start Your Project
                    </button>
                    <button className="w-full sm:w-auto glass hover:bg-foreground/5 px-8 py-4 rounded-full text-lg font-semibold transition-all border border-foreground/10 hover:border-foreground/20">
                        View Work
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
