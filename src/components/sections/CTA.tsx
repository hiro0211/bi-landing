"use client";

import React from "react";
import FadeIn from "../ui/FadeIn";
import GradientText from "../text/GradientText";

/**
 * CTAセクション
 * Grainient背景 + アクションボタン
 */
const CTA: React.FC = () => {
    return (
        <section className="relative py-32 px-6">
            <div className="mx-auto max-w-4xl">
                <FadeIn>
                    <div className="relative overflow-hidden rounded-3xl border border-white/10 p-12 text-center md:p-16">
                        {/* グラデーション背景 */}
                        <div
                            className="absolute inset-0"
                            aria-hidden="true"
                            style={{
                                background: "linear-gradient(135deg, #4f46e5, #7c3aed, #06b6d4)",
                                backgroundSize: "400% 400%",
                                animation: "gradient-shift 8s ease infinite",
                                opacity: 0.15,
                            }}
                        />
                        {/* グレインオーバーレイ */}
                        <div className="pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden="true">
                            <svg width="100%" height="100%">
                                <filter id="cta-grain">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                                </filter>
                                <rect width="100%" height="100%" filter="url(#cta-grain)" />
                            </svg>
                        </div>

                        <div className="relative z-10">
                            <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
                                <GradientText
                                    text="データドリブン営業"
                                    colors={["#c7d2fe", "#e9d5ff", "#a5f3fc", "#c7d2fe"]}
                                    speed={4}
                                />
                                <br />
                                を、今日から。
                            </h2>
                            <p className="mx-auto mb-10 max-w-xl text-lg text-white/50">
                                14日間の無料トライアルで、InsightFlowの全機能をお試しいただけます。
                                クレジットカード不要で即日開始。
                            </p>

                            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                                <a
                                    href="#"
                                    className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-gray-900 transition-all duration-300 hover:bg-white/90 hover:shadow-lg hover:shadow-white/10"
                                >
                                    無料トライアルを開始
                                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </a>
                                <a
                                    href="#"
                                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white/80 transition-all duration-300 hover:border-white/40 hover:text-white"
                                >
                                    お問い合わせ
                                </a>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
};

CTA.displayName = "CTA";
export default CTA;