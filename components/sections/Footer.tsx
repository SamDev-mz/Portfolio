"use client";

export default function Footer() {
    return (
        <footer className="border-t py-10" style={{ borderColor: "rgba(255,255,255,0.05)", background: "var(--surface)" }}>
            <div className="section-wrap flex flex-col md:flex-row items-center justify-between gap-5">
                <div className="flex items-center gap-2.5">
                    <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                        <rect width="32" height="32" rx="8" fill="url(#fg)" />
                        <path d="M8 16 L13 10 L19 22 L24 16" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <defs>
                            <linearGradient id="fg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#00c8f0" />
                                <stop offset="1" stopColor="#8b6eff" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="font-display font-bold text-white">Sami<span style={{ color: "#00c8f0" }}>.</span></span>
                </div>

                <p className="font-mono text-xs text-[#3a3a52] text-center">
                    © {new Date().getFullYear()} Sami Maulana Zullal — Built with Next.js & Tailwind CSS
                </p>

                <div className="flex items-center gap-2 font-mono text-xs text-[#00e5b0]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00e5b0] animate-pulse" />
                    Open to work
                </div>
            </div>
        </footer>
    );
}