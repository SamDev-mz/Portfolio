"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
    { href: "home", label: "Home" },
    { href: "about", label: "About" },
    { href: "skills", label: "Skills" },
    { href: "experience", label: "Experience" },
    { href: "projects", label: "Projects" },
    { href: "certifications", label: "Certs" },
    { href: "contact", label: "Contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("home");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 40);
            const ids = links.map((l) => l.href);
            for (const id of [...ids].reverse()) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 140) { setActive(id); break; }
            }
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const go = (id: string) => {
        setOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <motion.nav
                initial={{ y: -64, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [.16, 1, .3, 1] }}
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-white/5 shadow-2xl" : ""}`}
            >
                <div className="section-wrap flex items-center justify-between h-16">
                    <button onClick={() => go("home")} className="flex items-center gap-2.5 group">
                        <div className="relative w-8 h-8">
                            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                <rect width="32" height="32" rx="8" fill="url(#ng)" />
                                <path d="M8 16 L13 10 L19 22 L24 16" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                <defs>
                                    <linearGradient id="ng" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#00c8f0" />
                                        <stop offset="1" stopColor="#8b6eff" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <span className="font-display font-bold text-white group-hover:text-[#00c8f0] transition-colors">
                            Sami<span style={{ color: "#00c8f0" }}>.</span>
                        </span>
                    </button>

                    <div className="hidden md:flex items-center gap-1">
                        {links.map((l) => (
                            <button
                                key={l.href}
                                onClick={() => go(l.href)}
                                className={`relative px-4 py-2 text-sm rounded-lg transition-all duration-200 font-medium ${active === l.href ? "text-[#00c8f0]" : "text-[#8888a0] hover:text-white"
                                    }`}
                            >
                                {l.label}
                                {active === l.href && (
                                    <motion.div
                                        layoutId="pill"
                                        className="absolute inset-0 rounded-lg"
                                        style={{ background: "rgba(0,200,240,0.08)", border: "1px solid rgba(0,200,240,0.2)" }}
                                        transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href="/CV_SamiMaulana.pdf"
                            download="CV_SamiMaulana.pdf"
                            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold btn-primary"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 16 16"><path d="M8 1v9M4 7l4 4 4-4M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            Download CV
                        </a>
                        <button onClick={() => setOpen(!open)} className="md:hidden text-[#8888a0] hover:text-white">
                            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </motion.nav >

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 28 }}
                        className="fixed inset-0 z-40 pt-16 glass"
                    >
                        <div className="flex flex-col gap-1 p-5">
                            {links.map((l, i) => (
                                <motion.button
                                    key={l.href}
                                    initial={{ opacity: 0, x: 24 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                    onClick={() => go(l.href)}
                                    className="text-left py-4 px-4 text-lg font-medium text-[#8888a0] hover:text-white border-b border-white/5"
                                >
                                    {l.label}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}