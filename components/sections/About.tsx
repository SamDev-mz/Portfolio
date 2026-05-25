"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import Image from "next/image";

const highlights = [
    {
        label: "Network Engineering", desc: "Mikrotik, Huawei, Juniper", color: "#00c8f0",
        icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M2 12h4M18 12h4M12 2v4M12 18v4M6.34 6.34l2.83 2.83M14.83 14.83l2.84 2.83M6.34 17.66l2.83-2.83M14.83 9.17l2.84-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" /></svg>
    },
    {
        label: "Monitoring Systems", desc: "Zabbix, Observium, Cacti", color: "#8b6eff",
        icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    },
    {
        label: "Linux Administration", desc: "Ubuntu, Debian, Server Ops", color: "#00e5b0",
        icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
    },
    {
        label: "Infrastructure Design", desc: "LLD, HLD, Topology", color: "#f5c842",
        icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><rect x="3" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2" /><rect x="15" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2" /><rect x="9" y="15" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2" /><path d="M6 9v3h6M18 9v3h-6M12 12v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    },
];

export default function About() {
    return (
        <section id="about" className="py-28 md:py-36">
            <div className="section-wrap">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="section-label">01 — about</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                        About Me
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-12 items-start">
                    {/* Left — text + terminal */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [.16, 1, .3, 1] }}
                        className="lg:col-span-3"
                    >
                        {/* Profile identity row */}
                        <div className="flex items-center gap-4 mb-8">
                            <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-white/10 shrink-0">
                                <Image
                                    src="/profile.png"
                                    alt="Sami Maulana Zullal"
                                    fill
                                    className="object-cover object-top"
                                    sizes="64px"
                                    priority
                                />
                            </div>
                            <div>
                                <div className="text-white font-semibold font-display">Sami Maulana Zullal</div>
                                <div className="font-mono text-xs text-[#8888a0] mt-0.5">Monitoring & Network Engineer</div>
                                {/* Open to Work badge */}
                                <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full border border-[#00e5b0]/25 bg-[#00e5b0]/8">
                                    <span className="relative flex h-1.5 w-1.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5b0] opacity-60" />
                                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00e5b0]" />
                                    </span>
                                    <span className="font-mono text-[10px] text-[#00e5b0]">Open to Work</span>
                                </div>
                            </div>
                        </div>

                        {personalInfo.about.split("\n\n").map((p, i) => (
                            <p key={i} className="text-[#8888a0] text-lg leading-[1.8] mb-5">{p}</p>
                        ))}

                        {/* Terminal block */}
                        <div className="mt-8 rounded-xl bg-[#0c0c10] border border-white/6 overflow-hidden">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                                <span className="font-mono text-xs text-[#3a3a52] ml-2">sami@network:~$</span>
                            </div>
                            <div className="p-5 font-mono text-sm space-y-2">
                                <div><span className="text-[#8b6eff]">const</span> <span className="text-[#00c8f0]">engineer</span> <span className="text-white">=</span> <span className="text-[#3a3a52]">{"{"}</span></div>
                                <div className="pl-4"><span className="text-[#00e5b0]">role</span><span className="text-white">:</span> <span className="text-[#f5c842]">&quot;Monitoring & Network Engineer&quot;</span><span className="text-[#3a3a52]">,</span></div>
                                <div className="pl-4"><span className="text-[#00e5b0]">location</span><span className="text-white">:</span> <span className="text-[#f5c842]">&quot;Bogor, Jawa Barat&quot;</span><span className="text-[#3a3a52]">,</span></div>
                                <div className="pl-4"><span className="text-[#00e5b0]">status</span><span className="text-white">:</span> <span className="text-[#00e5b0]">&quot;open_to_work&quot;</span><span className="text-[#3a3a52]">,</span></div>
                                <div className="pl-4"><span className="text-[#00e5b0]">education</span><span className="text-white">:</span> <span className="text-[#f5c842]">&quot;SMK N 1 Cileungsi — TKJ&quot;</span></div>
                                <div><span className="text-[#3a3a52]">{"}"}</span></div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right — photo card + highlight cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [.16, 1, .3, 1] }}
                        className="lg:col-span-2 flex flex-col gap-4"
                    >
                        {/* Profile photo card */}
                        <div className="relative w-full rounded-2xl overflow-hidden border border-white/8 bg-[#13131a]">
                            <div className="relative w-full aspect-[3/4]">
                                <Image
                                    src="/profile.png"
                                    alt="Sami Maulana Zullal — Monitoring & Network Engineer"
                                    fill
                                    className="object-cover object-top"
                                    sizes="(max-width: 1024px) 100vw, 300px"
                                    priority
                                />
                                {/* Gradient overlay bottom */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] via-transparent to-transparent" />
                            </div>
                            {/* Name overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-5">
                                <div className="font-display text-base font-bold text-white">Sami Maulana Zullal</div>
                                <div className="font-mono text-xs text-[#8888a0] mt-0.5">Bogor, Jawa Barat · Indonesia</div>
                            </div>
                        </div>

                        {/* Highlight cards 2x2 */}
                        <div className="grid grid-cols-2 gap-3">
                            {highlights.map((h, i) => (
                                <motion.div
                                    key={h.label}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="p-4 rounded-xl border border-white/6 bg-[#13131a] card-lift cursor-default"
                                    style={{ "--hover-color": h.color } as React.CSSProperties}
                                >
                                    <div className="w-9 h-9 rounded-lg mb-3 flex items-center justify-center" style={{ background: `${h.color}12`, color: h.color }}>
                                        {h.icon}
                                    </div>
                                    <p className="text-white text-xs font-semibold mb-1 leading-tight">{h.label}</p>
                                    <p className="text-[#8888a0] text-[11px]">{h.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}