"use client";

import { motion } from "framer-motion";
import { certifications } from "@/data/portfolio";

// Badge illustration SVG per certification
const CertBadge = ({ color }: { color: string }) => (
    <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16">
        <circle cx="40" cy="40" r="36" fill={color} fillOpacity="0.08" stroke={color} strokeOpacity="0.2" strokeWidth="1.5" />
        <circle cx="40" cy="40" r="26" fill={color} fillOpacity="0.06" stroke={color} strokeOpacity="0.15" strokeWidth="1" />
        <path d="M40 22 L44 33 L56 33 L46.5 40 L50 51 L40 44.5 L30 51 L33.5 40 L24 33 L36 33 Z"
            fill={color} fillOpacity="0.7" stroke={color} strokeWidth="0.5" />
        <circle cx="40" cy="40" r="36" fill="none" stroke={color} strokeOpacity="0.1" strokeWidth="1.5">
            <animate attributeName="r" values="36;38;36" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite" />
        </circle>
    </svg>
);

export default function Certifications() {
    return (
        <section id="certifications" className="py-28 md:py-36">
            <div className="section-wrap">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="section-label">05 — certifications</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Certifications
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-5">
                    {certifications.map((cert, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6, ease: [.16, 1, .3, 1] }}
                            className="relative overflow-hidden rounded-2xl border p-6 card-lift"
                            style={{ background: "var(--card)", borderColor: "rgba(255,255,255,0.06)" }}
                        >
                            {/* Shimmer */}
                            <div className="absolute inset-0 cert-shimmer pointer-events-none rounded-2xl" />
                            {/* Background glow */}
                            <div
                                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl pointer-events-none"
                                style={{ background: cert.color, opacity: 0.06 }}
                            />

                            <div className="relative flex items-start gap-5">
                                <CertBadge color={cert.color} />
                                <div className="flex-1">
                                    <h3 className="font-display font-bold text-white text-lg mb-1">{cert.title}</h3>
                                    <p className="text-[#8888a0] text-sm mb-3">{cert.issuer}</p>
                                    <div className="flex flex-wrap gap-2">
                                        <span
                                            className="text-xs px-3 py-1 rounded-lg font-mono"
                                            style={{ background: `${cert.color}10`, color: cert.color, border: `1px solid ${cert.color}20` }}
                                        >
                                            {cert.valid}
                                        </span>
                                        <span className="text-xs px-3 py-1 rounded-lg font-mono text-[#8888a0] bg-white/4 border border-white/6">
                                            {cert.year}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}