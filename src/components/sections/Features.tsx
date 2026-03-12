"use client";

import React from "react";
import SpotlightCard from "../ui/SpotlightCard";
import FadeIn from "../ui/FadeIn";
import GradientText from "../text/GradientText";

/** 機能データ */
const features = [
    {
        icon: (
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
        title: "リアルタイムダッシュボード",
        description: "売上・KPI・パイプラインをリアルタイムで可視化。直感的なUIで瞬時にインサイトを把握できます。",
        color: "rgba(99, 102, 241, 0.15)",
    },
    {
        icon: (
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
        ),
        title: "AIインサイト",
        description: "機械学習が営業データのパターンを自動検出。次のアクションを提案し、成約率を向上させます。",
        color: "rgba(168, 85, 247, 0.15)",
    },
    {
        icon: (
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
            </svg>
        ),
        title: "RAGチャット",
        description: "社内ナレッジを学習したAIチャットで、営業メソッドや過去事例を即座に検索・活用できます。",
        color: "rgba(6, 182, 212, 0.15)",
    },
    {
        icon: (
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
            </svg>
        ),
        title: "商談分析",
        description: "CRMデータから勝ちパターンを分析。各商談の成約確度と最適なアクションを可視化します。",
        color: "rgba(34, 197, 94, 0.15)",
    },
    {
        icon: (
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
        ),
        title: "エンタープライズセキュリティ",
        description: "テナント分離・MFA必須・監査ログ完備。エンタープライズ品質のセキュリティを標準装備。",
        color: "rgba(251, 146, 60, 0.15)",
    },
    {
        icon: (
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
            </svg>
        ),
        title: "OPSスコアリング",
        description: "営業パフォーマンスを独自指標OPSで数値化。月次推移で成長を実感できます。",
        color: "rgba(236, 72, 153, 0.15)",
    },
];

/**
 * 機能紹介セクション
 * SpotlightCard + FadeInアニメーション
 */
const Features: React.FC = () => {
    return (
        <section id="features" className="relative py-32 px-6">
            <div className="mx-auto max-w-6xl">
                {/* セクションヘッダー */}
                <FadeIn className="mb-16 text-center">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-400">
                        Features
                    </p>
                    <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
                        営業を、
                        <GradientText
                            text="データドリブン"
                            colors={["#818cf8", "#c084fc", "#22d3ee", "#818cf8"]}
                            speed={4}
                        />
                        に。
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-white/50">
                        InsightFlowは、散在する営業データを統合し、
                        AIの力で実用的なインサイトに変換します。
                    </p>
                </FadeIn>

                {/* 機能カード */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, i) => (
                        <FadeIn key={i} delay={i * 0.1} className="h-full">
                            <SpotlightCard
                                spotlightColor={feature.color}
                                className="h-full p-8"
                            >
                                <div className="mb-4 inline-flex rounded-xl bg-white/[0.05] p-3 text-indigo-400">
                                    {feature.icon}
                                </div>
                                <h3 className="mb-3 text-xl font-semibold text-white">
                                    {feature.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-white/50">
                                    {feature.description}
                                </p>
                            </SpotlightCard>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

Features.displayName = "Features";
export default Features;