"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

const socials = [
    {
        label: "Email", value: "samimaulana20@gmail.com", href: `mailto:${personalInfo.email}`, color: "#00c8f0",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                <path d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        label: "WhatsApp", value: "+62 877-3318-7163", href: personalInfo.whatsapp, color: "#00e5b0",
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.405A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.952 7.952 0 01-4.076-1.12l-.29-.174-3.007.849.841-3.093-.19-.302A7.952 7.952 0 014 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn", value: "sami-maulana-zullal", href: personalInfo.linkedin, color: "#8b6eff",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        label: "GitHub", value: "samimaulana", href: personalInfo.github, color: "#8888a0",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
];

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(personalInfo.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);
        await new Promise(r => setTimeout(r, 1500));
        setSending(false);
        setSent(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSent(false), 4000);
    };

    return (
        <section id="contact" className="py-28 md:py-36">
            <div className="section-wrap">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="section-label">06 — contact</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Get In Touch
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [.16, 1, .3, 1] }}
                    >
                        <p className="text-[#8888a0] text-lg leading-relaxed mb-10">
                            Sedang mencari kandidat untuk posisi network, infrastructure, atau monitoring? Atau punya project menarik? Jangan ragu menghubungi saya.
                        </p>

                        {/* Email copy */}
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-[#13131a] border border-white/6 mb-6">
                            <div className="w-9 h-9 rounded-lg bg-[#00c8f0]/10 flex items-center justify-center text-[#00c8f0] flex-shrink-0">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                                    <path d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="font-mono text-sm text-white flex-1">{personalInfo.email}</span>
                            <button
                                onClick={copy}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all"
                                style={{ background: copied ? "rgba(0,229,176,0.15)" : "rgba(0,200,240,0.1)", color: copied ? "#00e5b0" : "#00c8f0" }}
                            >
                                {copied ? (
                                    <><svg className="w-3 h-3" fill="none" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg> Copied!</>
                                ) : (
                                    <><svg className="w-3 h-3" fill="none" viewBox="0 0 12 12"><rect x="1" y="3" width="7" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" /><path d="M4 3V2a1 1 0 011-1h5a1 1 0 011 1v7a1 1 0 01-1 1H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg> Copy</>
                                )}
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 p-4 rounded-xl bg-[#13131a] border border-white/6 card-lift group"
                                >
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                                        style={{ background: `${s.color}10`, color: s.color }}
                                    >
                                        {s.icon}
                                    </div>
                                    <div>
                                        <p className="text-white text-sm font-semibold">{s.label}</p>
                                        <p className="font-mono text-xs text-[#8888a0]">{s.value}</p>
                                    </div>
                                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: s.color }}>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </a>
                            ))}
                </div>
            </motion.div>

            {/* Right — form */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [.16, 1, .3, 1] }}
            >
                <form onSubmit={submit} className="flex flex-col gap-4">
                    {[
                        { key: "name", label: "NAME", type: "text", ph: "Your full name" },
                        { key: "email", label: "EMAIL", type: "email", ph: "your@email.com" },
                    ].map((f) => (
                        <div key={f.key}>
                            <label className="font-mono text-[10px] text-[#3a3a52] tracking-widest mb-2 block">{f.label}</label>
                            <input
                                type={f.type}
                                required
                                placeholder={f.ph}
                                value={form[f.key as "name" | "email"]}
                                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                                className="w-full px-4 py-3.5 rounded-xl bg-[#13131a] border border-white/6 text-white placeholder:text-[#3a3a52] focus:border-[#00c8f0]/30 focus:outline-none text-sm transition-colors"
                            />
                        </div>
                    ))}
                    <div>
                        <label className="font-mono text-[10px] text-[#3a3a52] tracking-widest mb-2 block">MESSAGE</label>
                        <textarea
                            required
                            rows={6}
                            placeholder="Your message..."
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            className="w-full px-4 py-3.5 rounded-xl bg-[#13131a] border border-white/6 text-white placeholder:text-[#3a3a52] focus:border-[#00c8f0]/30 focus:outline-none text-sm resize-none transition-colors"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={sending}
                        className="btn-primary flex items-center justify-center gap-2.5 py-4 rounded-xl text-sm font-semibold disabled:opacity-60 mt-1"
                    >
                        {sent ? (
                            <><svg className="w-4 h-4" fill="none" viewBox="0 0 16 16"><path d="M2 8l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg> Message Sent!</>
                        ) : sending ? (
                            <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Sending...</>
                        ) : (
                            <><svg className="w-4 h-4" fill="none" viewBox="0 0 16 16"><path d="M14 2L1 7l5 3 2 5 6-13z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg> Send Message</>
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
            </div >
        </section >
    );
}