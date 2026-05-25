"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { experiences } from "@/data/portfolio";

// BlurReveal — tidak pakai wrapper div tambahan, langsung motion.div
function BlurReveal({
    children,
    delay = 0,
    className,
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.div>
    );
}

function ShimmerText({ children, color }: { children: React.ReactNode; color: string }) {
    return (
        <>
            <style>{`
                @keyframes shimmerText {
                    from { background-position: 200% center; }
                    to   { background-position: -200% center; }
                }
            `}</style>
            <span
                className="font-display text-3xl font-bold"
                style={{
                    background: `linear-gradient(90deg, ${color}70 20%, ${color} 40%, #ffffff 50%, ${color} 60%, ${color}70 80%)`,
                    backgroundSize: "200% auto",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "shimmerText 3s linear infinite",
                }}
            >
                {children}
            </span>
        </>
    );
}

export default function Experience() {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section id="experience" className="py-28 md:py-36">
            <div className="section-wrap">

                {/* Header */}
                <BlurReveal className="mb-16">
                    <div className="section-label">03 — experience</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Work Experience
                    </h2>
                </BlurReveal>

                {/* Stats */}
                <BlurReveal delay={0.1} className="mb-14">
                    <div className="flex flex-wrap gap-x-10 gap-y-4">
                        {[
                            { value: "5+", label: "Companies", color: "#00c8f0" },
                            { value: "2y", label: "Total Experience", color: "#8b6eff" },
                            { value: "14+", label: "Months PKL", color: "#00e5b0" },
                        ].map((s) => (
                            <div key={s.label} className="flex items-end gap-2">
                                <ShimmerText color={s.color}>{s.value}</ShimmerText>
                                <span className="font-mono text-xs text-[#8888a0] mb-1.5">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </BlurReveal>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line — absolute ke parent .relative, bukan ke BlurReveal */}
                    <div className="absolute left-[18px] md:left-[22px] top-6 bottom-6 w-px tl-line" />

                    <div className="flex flex-col gap-4">
                        {experiences.map((exp, i) => (
                            <BlurReveal
                                key={i}
                                delay={i * 0.07}
                                className="relative pl-12 md:pl-16"
                            >
                                {/* Timeline dot — absolute terhadap BlurReveal yang sudah pakai relative */}
                                <motion.div
                                    className="absolute left-0 top-5 w-9 h-9 rounded-full border-2 flex items-center justify-center"
                                    animate={{
                                        borderColor: exp.color,
                                        background: `${exp.color}10`,
                                        boxShadow: open === i
                                            ? `0 0 0 4px ${exp.color}15, 0 0 20px ${exp.color}40`
                                            : `0 0 0 0px ${exp.color}00`,
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <motion.div
                                        className="w-2 h-2 rounded-full"
                                        style={{ background: exp.color }}
                                        animate={{ scale: open === i ? 1.4 : 1 }}
                                        transition={{ duration: 0.25 }}
                                    />
                                </motion.div>

                                {/* Card */}
                                <button
                                    onClick={() => setOpen(open === i ? null : i)}
                                    className="w-full text-left p-6 rounded-2xl border transition-all duration-300 bg-[#13131a] hover:bg-[#18181f]"
                                    style={{
                                        borderColor: open === i ? `${exp.color}30` : "rgba(255,255,255,0.06)",
                                        boxShadow: open === i
                                            ? `0 0 0 1px ${exp.color}15, 0 20px 40px rgba(0,0,0,0.3)`
                                            : "none",
                                    }}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                <h3 className="font-display font-bold text-white text-lg">{exp.role}</h3>
                                                <span
                                                    className="text-[10px] px-2.5 py-0.5 rounded-full font-mono font-medium"
                                                    style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}25` }}
                                                >
                                                    {exp.type}
                                                </span>
                                            </div>
                                            <p className="text-[#8888a0] font-medium text-sm mb-3">{exp.company}</p>
                                            <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#3a3a52] font-mono">
                                                <span>{exp.period}</span>
                                                <span>·</span>
                                                <span>{exp.location}</span>
                                                <span>·</span>
                                                <span>{exp.duration}</span>
                                            </div>
                                        </div>

                                        <motion.div
                                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1"
                                            animate={{
                                                background: open === i ? `${exp.color}15` : "rgba(255,255,255,0.04)",
                                                rotate: open === i ? 45 : 0,
                                            }}
                                            transition={{ duration: 0.25 }}
                                        >
                                            <svg className="w-4 h-4 text-[#8888a0]" fill="none" viewBox="0 0 16 16">
                                                <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                            </svg>
                                        </motion.div>
                                    </div>

                                    <AnimatePresence>
                                        {open === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35, ease: [.16, 1, .3, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pt-5 mt-5 border-t border-white/5">
                                                    <ul className="space-y-2.5 mb-5">
                                                        {exp.highlights.map((h, j) => (
                                                            <motion.li
                                                                key={j}
                                                                initial={{ opacity: 0, x: -8, filter: "blur(4px)" }}
                                                                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                                                transition={{ delay: j * 0.06, duration: 0.4 }}
                                                                className="flex gap-3 text-[#8888a0] text-sm leading-relaxed"
                                                            >
                                                                <svg className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: exp.color }} fill="none" viewBox="0 0 16 16">
                                                                    <path d="M4 8l3 3 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                                {h}
                                                            </motion.li>
                                                        ))}
                                                    </ul>
                                                    <div className="flex flex-wrap gap-2">
                                                        {exp.tech.map((t, j) => (
                                                            <motion.span
                                                                key={t}
                                                                initial={{ opacity: 0, scale: 0.85 }}
                                                                animate={{ opacity: 1, scale: 1 }}
                                                                transition={{ delay: j * 0.04 + 0.2 }}
                                                                className="text-xs px-3 py-1 rounded-lg font-mono"
                                                                style={{ background: `${exp.color}10`, color: exp.color, border: `1px solid ${exp.color}20` }}
                                                            >
                                                                {t}
                                                            </motion.span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </button>
                            </BlurReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}