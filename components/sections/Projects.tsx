"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";

function GlareCard({
    children,
    color,
    className,
    isHovered,
    onMouseEnter,
    onMouseLeave,
}: {
    children: React.ReactNode;
    color: string;
    className?: string;
    isHovered: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setGlare({ x, y, opacity: 1 });
        setTilt({
            rotateX: ((y - 50) / 50) * -6,
            rotateY: ((x - 50) / 50) * 6,
        });
    }, []);

    const handleMouseLeaveInternal = useCallback(() => {
        setGlare((g) => ({ ...g, opacity: 0 }));
        setTilt({ rotateX: 0, rotateY: 0 });
        onMouseLeave();
    }, [onMouseLeave]);

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={onMouseEnter}
            onMouseLeave={handleMouseLeaveInternal}
            className={`relative rounded-2xl overflow-hidden border ${className ?? ""}`}
            style={{
                background: "var(--card)",
                borderColor: isHovered ? `${color}25` : "rgba(255,255,255,0.06)",
                transform: `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: "transform 0.15s ease, border-color 0.3s ease",
                willChange: "transform",
            }}
        >
            {/* Glare layer */}
            <div
                className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
                style={{
                    opacity: glare.opacity,
                    transition: "opacity 0.3s ease",
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, ${color}20 0%, transparent 65%)`,
                }}
            />
            {/* Edge shine */}
            <div
                className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
                style={{
                    opacity: glare.opacity * 0.4,
                    transition: "opacity 0.3s ease",
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.07) 0%, transparent 50%)`,
                }}
            />
            {children}
        </div>
    );
}

const ProjectIllustration = ({ category, color }: { category: string; color: string }) => {
    if (category === "Monitoring") return (
        <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="400" height="220" fill="url(#bg1)" />
            {[0, 1, 2, 3, 4].map(i => (
                <line key={i} x1="40" y1={40 + i * 36} x2="380" y2={40 + i * 36} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
                <line key={i} x1={40 + i * 48} y1="40" x2={40 + i * 48} y2="180" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            ))}
            <polyline
                points="40,140 80,120 120,130 160,80 200,110 240,60 280,90 320,50 360,70 380,65"
                stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="600" strokeDashoffset="0"
            >
                <animate attributeName="stroke-dashoffset" from="600" to="0" dur="2s" fill="freeze" />
            </polyline>
            <path d="M40,140 80,120 120,130 160,80 200,110 240,60 280,90 320,50 360,70 380,65 L380,180 L40,180 Z" fill={color} fillOpacity="0.06">
                <animate attributeName="opacity" from="0" to="1" dur="2.5s" fill="freeze" />
            </path>
            {[[80, 120], [160, 80], [240, 60], [320, 50]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4" fill={color}>
                    <animate attributeName="r" values="3;6;3" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                </circle>
            ))}
            <text x="50" y="198" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="DM Mono">TRAFFIC MONITOR — REAL TIME</text>
            <text x="340" y="198" fill={color} fontSize="9" fontFamily="DM Mono" fillOpacity="0.7">↑ 2.4Gb/s</text>
            <rect x="298" y="12" width="72" height="20" rx="10" fill={color} fillOpacity="0.15" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
            <text x="310" y="24" fill={color} fontSize="8" fontFamily="DM Mono">● LIVE</text>
            <defs>
                <linearGradient id="bg1" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0a0a0e" /><stop offset="1" stopColor="#0d0d14" />
                </linearGradient>
            </defs>
        </svg>
    );

    if (category === "Automation") return (
        <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="400" height="220" fill="url(#bg2)" />
            {[
                { x: 20, y: 85, w: 80, h: 50, label: "INPUT", sublabel: "WhatsApp" },
                { x: 160, y: 85, w: 80, h: 50, label: "AI ENGINE", sublabel: "Process" },
                { x: 300, y: 85, w: 80, h: 50, label: "OUTPUT", sublabel: "Mikrotik" },
            ].map((b, i) => (
                <g key={i}>
                    <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill={color} fillOpacity="0.08" stroke={color} strokeOpacity="0.25" strokeWidth="1" />
                    <text x={b.x + b.w / 2} y={b.y + 20} textAnchor="middle" fill="white" fontSize="8" fontFamily="DM Mono" fontWeight="bold">{b.label}</text>
                    <text x={b.x + b.w / 2} y={b.y + 34} textAnchor="middle" fill={color} fontSize="7.5" fontFamily="DM Mono" opacity="0.7">{b.sublabel}</text>
                </g>
            ))}
            <line x1="100" y1="110" x2="158" y2="110" stroke={color} strokeWidth="1.5" strokeDasharray="4 3" strokeOpacity="0.6">
                <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1s" repeatCount="indefinite" />
            </line>
            <polygon points="155,106 163,110 155,114" fill={color} fillOpacity="0.7" />
            <line x1="240" y1="110" x2="298" y2="110" stroke={color} strokeWidth="1.5" strokeDasharray="4 3" strokeOpacity="0.6">
                <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1s" repeatCount="indefinite" />
            </line>
            <polygon points="295,106 303,110 295,114" fill={color} fillOpacity="0.7" />
            {["$ api.send(command)", "> route add 192.168/24", "> hotspot enable", "✓ executed in 0.3s"].map((line, i) => (
                <text key={i} x="20" y={165 + i * 13} fill={i === 3 ? "#00e5b0" : "rgba(255,255,255,0.25)"} fontSize="8.5" fontFamily="DM Mono">{line}</text>
            ))}
            <defs>
                <linearGradient id="bg2" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0a0a0e" /><stop offset="1" stopColor="#0d0d14" />
                </linearGradient>
            </defs>
        </svg>
    );

    if (category === "Infrastructure") return (
        <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="400" height="220" fill="url(#bg3)" />
            {[0, 1, 2].map((j) => (
                <g key={j} transform={`translate(${30 + j * 110}, 40)`}>
                    <rect width="80" height="130" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                        <g key={i}>
                            <rect x="8" y={10 + i * 20} width="64" height="12" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                            <circle cx="65" cy={16 + i * 20} r="2.5" fill={i === 0 ? color : i < 3 ? "#00e5b0" : "#3a3a52"}>
                                {i < 3 && <animate attributeName="opacity" values="1;0.3;1" dur={`${1 + i * 0.5}s`} repeatCount="indefinite" />}
                            </circle>
                            <rect x="10" y={12 + i * 20} width={20 + j * 8} height="3" rx="1" fill={color} fillOpacity={i === 0 ? "0.5" : "0.15"} />
                        </g>
                    ))}
                    <text x="40" y="150" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="DM Mono">RACK-{j + 1}</text>
                </g>
            ))}
            <rect x="20" y="185" width="360" height="20" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <text x="30" y="198" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="DM Mono">DATACENTER STATUS</text>
            <rect x="200" y="188" width="60" height="14" rx="3" fill={color} fillOpacity="0.12" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
            <text x="230" y="198" textAnchor="middle" fill={color} fontSize="8" fontFamily="DM Mono">● ONLINE</text>
            <text x="340" y="198" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="DM Mono">CPU 34%</text>
            <defs>
                <linearGradient id="bg3" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0a0a0e" /><stop offset="1" stopColor="#0d0d14" />
                </linearGradient>
            </defs>
        </svg>
    );

    if (category === "Design") return (
        <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="400" height="220" fill="url(#bg4)" />
            <circle cx="200" cy="100" r="20" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.5" strokeOpacity="0.5" />
            <text x="200" y="96" textAnchor="middle" fill="white" fontSize="7" fontFamily="DM Mono">CORE</text>
            <text x="200" y="107" textAnchor="middle" fill={color} fontSize="6" fontFamily="DM Mono">MX204</text>
            {[
                { x: 80, y: 55, label: "DIST-1" }, { x: 320, y: 55, label: "DIST-2" },
                { x: 60, y: 160, label: "ACC-1" }, { x: 200, y: 185, label: "ACC-2" }, { x: 340, y: 160, label: "ACC-3" },
            ].map((n, i) => (
                <g key={i}>
                    <line x1="200" y1="100" x2={n.x} y2={n.y} stroke={color} strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.3">
                        <animate attributeName="stroke-dashoffset" from="0" to="16" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
                    </line>
                    <circle cx={n.x} cy={n.y} r="14" fill={color} fillOpacity="0.08" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
                    <text x={n.x} y={n.y + 4} textAnchor="middle" fill={color} fontSize="6.5" fontFamily="DM Mono">{n.label}</text>
                </g>
            ))}
            <text x="200" y="210" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="8" fontFamily="DM Mono">NETWORK TOPOLOGY — HLD/LLD DESIGN</text>
            <defs>
                <linearGradient id="bg4" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0a0a0e" /><stop offset="1" stopColor="#0d0d14" />
                </linearGradient>
            </defs>
        </svg>
    );

    return (
        <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="400" height="220" fill="#0a0a0e" />
            <text x="200" y="115" textAnchor="middle" fill={color} fontSize="14" fontFamily="DM Mono">{category}</text>
        </svg>
    );
};

const cats = ["All", "Monitoring", "Automation", "Infrastructure", "Design"];

export default function Projects() {
    const [filter, setFilter] = useState("All");
    const [hovered, setHovered] = useState<number | null>(null);

    const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

    return (
        <section id="projects" className="py-28 md:py-36" style={{ background: "var(--surface)" }}>
            <div className="section-wrap">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10"
                >
                    <div className="section-label">04 — projects</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Featured Projects
                    </h2>
                </motion.div>

                {/* Filter chips */}
                <div className="flex flex-wrap gap-2 mb-12">
                    {cats.map((c) => (
                        <button
                            key={c}
                            onClick={() => setFilter(c)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === c
                                    ? "bg-white/10 text-white border border-white/20"
                                    : "text-[#8888a0] hover:text-white glass border border-white/6"
                                }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={filter}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {filtered.map((proj, i) => (
                            <motion.div
                                key={proj.title}
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08, duration: 0.5, ease: [.16, 1, .3, 1] }}
                            >
                                <GlareCard
                                    color={proj.color}
                                    className="h-full"
                                    isHovered={hovered === i}
                                    onMouseEnter={() => setHovered(i)}
                                    onMouseLeave={() => setHovered(null)}
                                >
                                    {/* Illustration area */}
                                    <div className="relative h-[180px] overflow-hidden">
                                        {/* SVG illustration — scales slightly on hover */}
                                        <div
                                            className="absolute inset-0 transition-transform duration-500 ease-out"
                                            style={{ transform: hovered === i ? "scale(1.06)" : "scale(1)" }}
                                        >
                                            <ProjectIllustration category={proj.category} color={proj.color} />
                                        </div>

                                        {/* Hover overlay — controlled by isHovered state, not CSS */}
                                        <div
                                            className="absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-300"
                                            style={{
                                                opacity: hovered === i ? 1 : 0,
                                                background: `${proj.color}15`,
                                                backdropFilter: hovered === i ? "blur(2px)" : "blur(0px)",
                                                pointerEvents: hovered === i ? "auto" : "none",
                                            }}
                                        >
                                            <button
                                                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform duration-200 hover:scale-105"
                                                style={{ background: proj.color, color: "#000" }}
                                            >
                                                View Details
                                            </button>
                                            <button className="px-4 py-2.5 rounded-xl text-sm font-semibold glass border text-white border-white/20 transition-transform duration-200 hover:scale-105">
                                                GitHub
                                            </button>
                                        </div>

                                        {/* Category badge */}
                                        <div
                                            className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium z-20"
                                            style={{ background: `${proj.color}18`, color: proj.color, border: `1px solid ${proj.color}25` }}
                                        >
                                            {proj.category}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-5">
                                        <h3 className="font-display font-bold text-white text-lg mb-2">{proj.title}</h3>
                                        <p className="text-[#8888a0] text-sm leading-relaxed mb-4">{proj.description}</p>

                                        {/* Impact */}
                                        <div
                                            className="text-xs px-3 py-2 rounded-lg font-mono mb-4 flex items-center gap-2"
                                            style={{ background: `${proj.color}08`, color: proj.color, border: `1px solid ${proj.color}15` }}
                                        >
                                            <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 12 12">
                                                <path d="M6 1l1.2 3.6L11 5l-2.7 2.6.6 3.8L6 9.6 3.1 11.4l.6-3.8L1 5l3.8-.4z" fill="currentColor" />
                                            </svg>
                                            {proj.impact}
                                        </div>

                                        {/* Tech stack */}
                                        <div className="flex flex-wrap gap-1.5">
                                            {proj.tech.map((t) => (
                                                <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/4 text-[#8888a0] font-mono border border-white/5">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bottom accent bar */}
                                    <div
                                        className="h-px mx-5 mb-5 transition-opacity duration-300"
                                        style={{
                                            background: `linear-gradient(90deg, ${proj.color}50, transparent)`,
                                            opacity: hovered === i ? 1 : 0,
                                        }}
                                    />
                                </GlareCard>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}