"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/data/portfolio";
import {
    Router, Radio, Globe, Network, Shield, Wifi, BarChart2,
    Server, Database, MonitorDot, Activity, Sprout, Cpu,
    Terminal, Container, Lock, Archive, Triangle, Layers,
    Palette, Plug, BrainCircuit,
} from "lucide-react";

type Category = keyof typeof skills;

const catColors: Record<Category, string> = {
    Networking: "#00c8f0",
    Monitoring: "#8b6eff",
    Infrastructure: "#00e5b0",
    Development: "#f5c842",
};

const catIcons: Record<Category, React.ReactNode> = {
    Networking: <Network size={20} />,
    Monitoring: <Activity size={20} />,
    Infrastructure: <Server size={20} />,
    Development: <Layers size={20} />,
};

const skillIconMap: Record<string, React.ReactNode> = {
    // Networking
    "Mikrotik RouterOS": <Router size={18} />,
    "Huawei NE8000": <Radio size={18} />,
    "Juniper MX204": <Globe size={18} />,
    "TCP/IP": <Network size={18} />,
    "VLAN": <Layers size={18} />,
    "VPN": <Lock size={18} />,
    "SNMP": <BarChart2 size={18} />,
    "DNS & DHCP": <Database size={18} />,
    "PPPoE": <Plug size={18} />,
    "Fiber Optic": <Wifi size={18} />,
    // Monitoring
    "Zabbix": <Activity size={18} />,
    "Observium": <MonitorDot size={18} />,
    "Cacti": <Sprout size={18} />,
    "Smokeping": <BarChart2 size={18} />,
    // Infrastructure
    "Proxmox VE": <Cpu size={18} />,
    "Linux Ubuntu/Debian": <Terminal size={18} />,
    "Docker": <Container size={18} />,
    "Unifi Controller": <Wifi size={18} />,
    "SSL/TLS": <Shield size={18} />,
    "Oxidized": <Archive size={18} />,
    // Development
    "Next.js": <Triangle size={18} />,
    "React": <Globe size={18} />,
    "Tailwind CSS": <Palette size={18} />,
    "API Integration": <Plug size={18} />,
    "AI Integration": <BrainCircuit size={18} />,
};

function proficiencyLabel(level: number) {
    if (level >= 88) return "Expert";
    if (level >= 78) return "Proficient";
    return "Familiar";
}

function SkillCard({ name, level, color, index }: { name: string; level: number; color: string; index: number }) {
    const icon = skillIconMap[name] ?? <Server size={18} />;
    const label = proficiencyLabel(level);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="group flex items-center gap-3 p-3.5 rounded-xl bg-[#13131a] border border-white/6 hover:border-white/12 transition-colors duration-300 cursor-default"
        >
            <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}
            >
                {icon}
            </div>
            <div className="flex flex-col min-w-0">
                <span className="text-sm text-white font-medium leading-tight truncate">{name}</span>
                <span className="font-mono text-[11px] mt-0.5" style={{ color: `${color}99` }}>
                    {label}
                </span>
            </div>
        </motion.div>
    );
}

export default function Skills() {
    const cats = Object.keys(skills) as Category[];
    const [active, setActive] = useState<Category>("Networking");
    const [key, setKey] = useState(0);

    const changeTab = (cat: Category) => { setActive(cat); setKey((k) => k + 1); };

    const activeSkills = skills[active];
    const color = catColors[active];

    const tierCount = (min: number, max = 101) =>
        activeSkills.filter((s) => s.level >= min && s.level < max).length;

    return (
        <section id="skills" className="py-28 md:py-36" style={{ background: "var(--surface)" }}>
            <div className="section-wrap">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="section-label">02 — skills</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Technical Skills
                    </h2>
                </motion.div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {cats.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => changeTab(cat)}
                            className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${active === cat
                                    ? "text-black"
                                    : "glass border border-white/6 text-[#8888a0] hover:text-white"
                                }`}
                            style={active === cat ? { background: catColors[cat], boxShadow: `0 0 24px ${catColors[cat]}40` } : {}}
                        >
                            {active === cat && (
                                <motion.span
                                    layoutId="tab-underline"
                                    className="absolute inset-0 rounded-xl"
                                    style={{ background: catColors[cat] }}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                                />
                            )}
                            <span className="relative z-10">{cat}</span>
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={active + key}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="grid lg:grid-cols-3 gap-8 items-start"
                    >
                        {/* Skill cards */}
                        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-2.5">
                            {activeSkills.map((s, i) => (
                                <SkillCard key={s.name} name={s.name} level={s.level} color={color} index={i} />
                            ))}
                        </div>

                        {/* Side panel */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.35, delay: 0.1 }}
                            className="flex flex-col gap-4"
                        >
                            {/* Category card */}
                            <div
                                className="p-5 rounded-2xl border"
                                style={{ background: `${color}06`, borderColor: `${color}20` }}
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                                    style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                                >
                                    {catIcons[active]}
                                </div>
                                <div className="font-display text-lg font-bold text-white">{active}</div>
                                <div className="font-mono text-xs text-[#8888a0] mt-1">
                                    {activeSkills.length} technologies
                                </div>

                                <div className="mt-5 space-y-2.5">
                                    {[
                                        { label: "Expert", opacity: "ff", min: 88 },
                                        { label: "Proficient", opacity: "99", min: 78, max: 88 },
                                        { label: "Familiar", opacity: "55", min: 0, max: 78 },
                                    ].map(({ label, opacity, min, max }) => {
                                        const count = tierCount(min, max ?? 101);
                                        return (
                                            <div key={label} className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: `${color}${opacity}` }} />
                                                    <span className="font-mono text-xs text-[#8888a0]">{label}</span>
                                                </div>
                                                <span className="font-mono text-xs font-bold" style={{ color: `${color}${opacity}` }}>
                                                    {count}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Top skill */}
                            <div className="p-4 rounded-xl bg-[#13131a] border border-white/6">
                                <div className="font-mono text-xs text-[#8888a0] mb-3">top skill</div>
                                {(() => {
                                    const top = activeSkills.reduce((m, s) => s.level > m.level ? s : m, activeSkills[0]);
                                    return (
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                                                style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                                            >
                                                {skillIconMap[top.name] ?? <Server size={18} />}
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-white">{top.name}</div>
                                                <div className="font-mono text-[11px]" style={{ color: `${color}99` }}>Expert</div>
                                            </div>
                                        </div>
                                    );
                                })()}
                            </div>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}