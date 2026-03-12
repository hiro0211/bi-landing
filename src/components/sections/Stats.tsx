"use client";

import React from "react";
import CountUp from "../text/CountUp";
import FadeIn from "../ui/FadeIn";

/** 統計データ */
const stats = [
    { end: 98, suffix: "%", label: "顧客満足度" },
    { end: 3.2, suffix: "x", label: "成約率向上", decimals: 1 },
    { end: 500, suffix: "+", label: "導入企業数" },
    { end: 40, suffix: "%", label: "工数削減" },
];

/**
 * 数値統計セクション
 * CountUpアニメーション付き
 */
const Stats: React.FC = () => {
    return (
        <section className="relative py-24 px-6">
            {/* 区切り線グラデーション */}
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"
                aria-hidden="true"
            />

            <div className="mx-auto max-w-5xl">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map((stat, i) => (
                        <FadeIn key={i} delay={i * 0.15} className="text-center">
                            <div className="mb-2 text-4xl font-bold text-white md:text-5xl">
                                <CountUp
                                    end={stat.end}
                                    suffix={stat.suffix}
                                    decimals={stat.decimals ?? 0}
                                    duration={2500}
                                />
                            </div>
                            <p className="text-sm text-white/40">{stat.label}</p>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

Stats.displayName = "Stats";
export default Stats;