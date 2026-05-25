"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

function Typer({ words }: { words: string[] }) {
    const [idx, setIdx] = useState(0);
    const [text, setText] = useState("");
    const [del, setDel] = useState(false);
    useEffect(() => {
        const w = words[idx];
        let t: ReturnType<typeof setTimeout>;
        if (!del && text.length < w.length) t = setTimeout(() => setText(w.slice(0, text.length + 1)), 75);
        else if (!del && text.length === w.length) t = setTimeout(() => setDel(true), 2200);
        else if (del && text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 35);
        else { setDel(false); setIdx((i) => (i + 1) % words.length); }
        return () => clearTimeout(t);
    }, [text, del, idx, words]);
    return (
        <span className="grad-blue font-display">
            {text}
            <span className="cursor-blink text-[#00c8f0]">|</span>
        </span>
    );
}

function NetworkViz() {
    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute w-72 h-72 rounded-full border border-[#00c8f0]/10 float-slow" />
            <div className="absolute w-56 h-56 rounded-full border border-[#8b6eff]/10 float" style={{ animationDelay: "1s" }} />

            <svg className="w-80 h-80 float" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="150" y1="150" x2="80" y2="80" stroke="url(#gl1)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5">
                    <animate attributeName="stroke-dashoffset" from="0" to="16" dur="2s" repeatCount="indefinite" />
                </line>
                <line x1="150" y1="150" x2="220" y2="80" stroke="url(#gl1)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5">
                    <animate attributeName="stroke-dashoffset" from="16" to="0" dur="2s" repeatCount="indefinite" />
                </line>
                <line x1="150" y1="150" x2="60" y2="180" stroke="url(#gl2)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5">
                    <animate attributeName="stroke-dashoffset" from="0" to="16" dur="3s" repeatCount="indefinite" />
                </line>
                <line x1="150" y1="150" x2="240" y2="180" stroke="url(#gl2)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5">
                    <animate attributeName="stroke-dashoffset" from="16" to="0" dur="3s" repeatCount="indefinite" />
                </line>
                <line x1="150" y1="150" x2="150" y2="250" stroke="url(#gl3)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5">
                    <animate attributeName="stroke-dashoffset" from="0" to="16" dur="2.5s" repeatCount="indefinite" />
                </line>
                <line x1="80" y1="80" x2="220" y2="80" stroke="#00c8f0" strokeWidth="0.5" opacity="0.2" />
                <line x1="60" y1="180" x2="240" y2="180" stroke="#8b6eff" strokeWidth="0.5" opacity="0.2" />

                <circle cx="150" cy="150" r="28" fill="url(#centerGrad)" opacity="0.9" />
                <circle cx="150" cy="150" r="28" fill="none" stroke="url(#gl1)" strokeWidth="1.5">
                    <animate attributeName="r" values="28;34;28" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0.3;0.9" dur="3s" repeatCount="indefinite" />
                </circle>
                <text x="150" y="145" textAnchor="middle" fill="white" fontSize="7" fontFamily="DM Mono" opacity="0.8">CORE</text>
                <text x="150" y="157" textAnchor="middle" fill="#00c8f0" fontSize="6" fontFamily="DM Mono">ROUTER</text>

                {[
                    { cx: 80, cy: 80, label: "SW-01", sublabel: "L3", color: "#00c8f0", durR: "2.5s", durO: "3.1s" },
                    { cx: 220, cy: 80, label: "SW-02", sublabel: "L3", color: "#00c8f0", durR: "3.2s", durO: "2.7s" },
                    { cx: 60, cy: 180, label: "MON", sublabel: "Zabbix", color: "#8b6eff", durR: "2.8s", durO: "3.4s" },
                    { cx: 240, cy: 180, label: "MON", sublabel: "Observ", color: "#8b6eff", durR: "3.5s", durO: "2.9s" },
                    { cx: 150, cy: 252, label: "FW", sublabel: "VPN", color: "#00e5b0", durR: "2.3s", durO: "3.0s" },
                ].map((n) => (
                    <g key={n.label + n.cx}>
                        <circle cx={n.cx} cy={n.cy} r="18" fill={n.color} fillOpacity="0.1" stroke={n.color} strokeWidth="1" strokeOpacity="0.4" />
                        <text x={n.cx} y={n.cy - 2} textAnchor="middle" fill="white" fontSize="6.5" fontFamily="DM Mono" opacity="0.9">{n.label}</text>
                        <text x={n.cx} y={n.cy + 8} textAnchor="middle" fill={n.color} fontSize="5.5" fontFamily="DM Mono">{n.sublabel}</text>
                        <circle cx={n.cx} cy={n.cy} r="4" fill={n.color} opacity="0.6">
                            <animate attributeName="r" values="4;8;4" dur={n.durR} repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.6;0;0.6" dur={n.durO} repeatCount="indefinite" />
                        </circle>
                        <circle cx={n.cx} cy={n.cy} r="3" fill={n.color} />
                    </g>
                ))}

                <circle r="3" fill="#00c8f0">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M150,150 L80,80" />
                </circle>
                <circle r="2.5" fill="#8b6eff">
                    <animateMotion dur="3s" repeatCount="indefinite" path="M150,150 L240,180" />
                </circle>
                <circle r="2" fill="#00e5b0">
                    <animateMotion dur="2.5s" repeatCount="indefinite" path="M150,150 L150,252" />
                </circle>

                <defs>
                    <linearGradient id="gl1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00c8f0" />
                        <stop offset="100%" stopColor="#8b6eff" />
                    </linearGradient>
                    <linearGradient id="gl2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8b6eff" />
                        <stop offset="100%" stopColor="#00e5b0" />
                    </linearGradient>
                    <linearGradient id="gl3" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#00c8f0" />
                        <stop offset="100%" stopColor="#00e5b0" />
                    </linearGradient>
                    <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#1a2a3a" />
                        <stop offset="100%" stopColor="#0d1520" />
                    </radialGradient>
                </defs>
            </svg>

            <div className="absolute top-4 right-8 font-mono text-[10px] text-[#00c8f0]/60 float" style={{ animationDelay: "0.5s" }}>
                uptime: 99.9%
            </div>
            <div className="absolute bottom-10 left-6 font-mono text-[10px] text-[#8b6eff]/60 float" style={{ animationDelay: "1.5s" }}>
                latency: 2ms
            </div>
            <div className="absolute top-1/3 right-4 font-mono text-[10px] text-[#00e5b0]/60 float" style={{ animationDelay: "2s" }}>
                nodes: 127
            </div>
        </div>
    );
}

export default function Hero() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const move = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            el.style.setProperty("--my", `${e.clientY - rect.top}px`);
        };
        el.addEventListener("mousemove", move);
        return () => el.removeEventListener("mousemove", move);
    }, []);

    const stagger = { visible: { transition: { staggerChildren: 0.1 } } };
    const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [.16, 1, .3, 1] as const } } };

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative min-h-screen flex items-center overflow-hidden dot-grid"
            style={{
                background: `radial-gradient(600px circle at var(--mx, 50%) var(--my, 40%), rgba(0,200,240,0.04) 0%, transparent 70%), var(--bg)`,
            }}
        >
            <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-[#00c8f0]/4 blur-[140px] pointer-events-none" />
            <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#8b6eff]/4 blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#00e5b0]/2 blur-[160px] pointer-events-none" />

            <div className="section-wrap w-full pt-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)]">
                    {/* Left */}
                    <motion.div variants={stagger} initial="hidden" animate="visible" className="py-16">

                        {/* Open to Work badge */}
                        <motion.div variants={fadeUp}>
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-[#00e5b0]/20 mb-8">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5b0] opacity-60" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e5b0]" />
                                </span>
                                <span className="font-mono text-xs text-[#00e5b0]">Open to Work</span>
                                <span className="text-[#3a3a52]">·</span>
                                <span className="font-mono text-xs text-[#8888a0]">{personalInfo.location}</span>
                            </div>
                        </motion.div>

                        <motion.p variants={fadeUp} className="font-mono text-[#8888a0] text-base mb-3">
                            Hi, I&apos;m
                        </motion.p>

                        <motion.h1 variants={fadeUp} className="font-display text-6xl md:text-7xl font-bold mb-5 leading-[1.05] tracking-tight">
                            <span className="text-white">Sami</span>
                            <br />
                            <span className="text-white">Maulana</span>
                            <span className="text-[#00c8f0]">.</span>
                        </motion.h1>

                        <motion.div variants={fadeUp} className="text-2xl md:text-3xl font-bold mb-6 h-10">
                            <Typer words={personalInfo.roles} />
                        </motion.div>

                        <motion.p variants={fadeUp} className="text-[#8888a0] text-lg leading-relaxed mb-10 max-w-lg">
                            {personalInfo.tagline}
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-14">
                            <button
                                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                                className="btn-primary flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm"
                            >
                                View Projects
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>

                            {/* Download CV */}
                            <a
                                href="/CV_SamiMaulana.pdf"
                                download="CV_SamiMaulana.pdf"
                                className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-white/8 text-white text-sm font-semibold hover:border-[#00c8f0]/30 hover:text-[#00c8f0] transition-all"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                                    <path d="M8 1v9M4 7l4 4 4-4M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Download CV
                            </a>

                        <button
                            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                            className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-white/8 text-[#8888a0] text-sm font-semibold hover:border-[#8b6eff]/30 hover:text-[#8b6eff] transition-all"
                        >
                            Contact Me
                        </button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div variants={fadeUp} className="flex gap-8">
                        {[
                            { value: "5+", label: "Companies" },
                            { value: "3", label: "Certifications" },
                            { value: "6+", label: "Projects" },
                            { value: "2y", label: "Experience" },
                        ].map((s, i) => (
                            <div key={s.label} className={`${i > 0 ? "border-l border-white/8 pl-8" : ""}`}>
                                <div className="font-display text-3xl font-bold grad-blue">{s.value}</div>
                                <div className="font-mono text-xs text-[#8888a0] mt-0.5">{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right — network viz */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3, ease: [.16, 1, .3, 1] }}
                    className="hidden lg:flex items-center justify-center"
                >
                    <div className="relative w-[420px] h-[420px]">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00c8f0]/5 via-transparent to-[#8b6eff]/5 blur-xl" />
                        <NetworkViz />
                    </div>
                </motion.div>
            </div>
        </div>

            {/* Scroll hint */ }
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
    >
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
            <div className="w-1 h-1.5 rounded-full bg-[#00c8f0] animate-bounce" />
        </div>
    </motion.div>
        </section >
    );
}