"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

/**
 * ナビゲーションバー
 * スクロールで背景がぼかし付きに変化
 */
const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "border-b border-white/[0.06] bg-[#050510]/80 backdrop-blur-xl"
                : "bg-transparent"
                }`}
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                {/* ロゴ */}
                <a href="#" className="text-xl font-bold text-white">
                    <span className="text-indigo-400">Insight</span>Flow
                </a>

                {/* ナビリンク */}
                <div className="hidden items-center gap-8 md:flex">
                    {["機能", "デモ", "料金"].map((item) => (
                        <a
                            key={item}
                            href={`#${item === "機能" ? "features" : item === "デモ" ? "demo" : "pricing"}`}
                            className="text-sm text-white/50 transition-colors hover:text-white"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                {/* CTAボタン */}
                <div className="flex items-center gap-3">
                    <a
                        href="#"
                        className="text-sm text-white/50 transition-colors hover:text-white"
                    >
                        ログイン
                    </a>
                    <a
                        href="#"
                        className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-indigo-500"
                    >
                        無料で始める
                    </a>
                </div>
            </div>
        </motion.nav>
    );
};

Navbar.displayName = "Navbar";
export default Navbar;