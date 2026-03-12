"use client";

import React from "react";
import Aurora from "../backgrounds/Aurora";
import BlurText from "../text/BlurText";
import GradientText from "../text/GradientText";
import { motion } from "motion/react";

/**
 * ヒーローセクション
 * Aurora背景 + BlurText + GradientText + CTAボタン
 */
const Hero: React.FC = () => {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
            <Aurora
                color1="#4f46e5"
                color2="#7c3aed"
                color3="#06b6d4"
                speed={10}
                blur={100}
                opacity={0.25}
            />

            {/* グレインオーバーレイ */}
            <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.03]" aria-hidden="true">
                <svg width="100%" height="100%">
                    <filter id="hero-grain">
                        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#hero-grain)" />
                </svg>
            </div>

            <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    {/* バッジ */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/70 backdrop-blur-sm">
                        <span
                            className="inline-block h-2 w-2 rounded-full bg-emerald-400"
                            style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
                        />
                        次世代BIプラットフォーム
                    </div>

                    {/* メインタイトル */}
                    <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
                        <BlurText text="データを、" delay={200} charDelay={40} className="block" />
                        <span className="block mt-2">
                            <GradientText
                                text="意思決定に。"
                                colors={["#818cf8", "#c084fc", "#22d3ee", "#818cf8"]}
                                speed={4}
                                className="text-5xl font-bold md:text-7xl"
                            />
                        </span>
                    </h1>

                    {/* サブタイトル */}
                    <BlurText
                        text="InsightFlowは営業データを直感的に可視化し、チームの成果を最大化するBIツールです。"
                        delay={800}
                        charDelay={15}
                        className="mx-auto mb-10 max-w-2xl text-lg text-white/60 md:text-xl"
                    />
                </motion.div>

                {/* CTAボタン */}
                <motion.div
                    className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                >
                    <a
                        href="#features"
                        className="group relative inline-flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/25"
                    >
                        無料で始める
                        <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                    <a
                        href="#demo"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white/80 transition-all duration-300 hover:border-white/40 hover:text-white"
                    >
                        デモを見る
                    </a>
                </motion.div>
            </div>

            {/* 下部グラデーション */}
            <div
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050510] to-transparent"
                aria-hidden="true"
            />
        </section>
    );
};

Hero.displayName = "Hero";
export default Hero;