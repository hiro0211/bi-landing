"use client";

import React from "react";
import FadeIn from "../ui/FadeIn";
import GradientText from "../text/GradientText";

/**
 * ダッシュボードプレビューセクション
 * モックUIでBIツールの画面イメージを表示
 */
const DashboardPreview: React.FC = () => {
    return (
        <section id="demo" className="relative py-32 px-6">
            <div className="mx-auto max-w-6xl">
                <FadeIn className="mb-16 text-center">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-400">
                        Dashboard
                    </p>
                    <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
                        <GradientText
                            text="直感的な"
                            colors={["#818cf8", "#c084fc", "#22d3ee", "#818cf8"]}
                            speed={4}
                        />
                        ダッシュボード
                    </h2>
                </FadeIn>

                {/* ダッシュボードモック */}
                <FadeIn distance={60} duration={0.8}>
                    <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-1 shadow-2xl shadow-indigo-500/5">
                        {/* ウィンドウバー */}
                        <div className="flex items-center gap-2 rounded-t-xl bg-white/[0.03] px-4 py-3">
                            <div className="flex gap-1.5">
                                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                                <div className="h-3 w-3 rounded-full bg-green-500/60" />
                            </div>
                            <div className="ml-4 flex-1 rounded-md bg-white/[0.05] px-3 py-1 text-xs text-white/30">
                                app.insightflow.io/dashboard
                            </div>
                        </div>

                        {/* ダッシュボード本体 */}
                        <div className="rounded-b-xl bg-[#0a0a1a] p-6">
                            <div className="grid gap-4 md:grid-cols-4">
                                {/* KPIカード群 */}
                                {[
                                    { label: "月間売上", value: "¥24.8M", change: "+12.3%", up: true },
                                    { label: "成約率", value: "34.2%", change: "+5.1%", up: true },
                                    { label: "商談数", value: "156", change: "+23", up: true },
                                    { label: "平均リードタイム", value: "18日", change: "-3日", up: true },
                                ].map((kpi, i) => (
                                    <div
                                        key={i}
                                        className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                                    >
                                        <p className="text-xs text-white/40">{kpi.label}</p>
                                        <p className="mt-1 text-2xl font-bold text-white">{kpi.value}</p>
                                        <p className={`mt-1 text-xs ${kpi.up ? "text-emerald-400" : "text-red-400"}`}>
                                            {kpi.change}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* チャートエリア */}
                            <div className="mt-4 grid gap-4 md:grid-cols-3">
                                {/* メインチャート */}
                                <div className="col-span-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                                    <p className="mb-4 text-sm font-medium text-white/60">月次売上推移</p>
                                    <div className="flex h-40 items-end gap-2">
                                        {[40, 55, 45, 65, 50, 75, 60, 85, 70, 90, 80, 95].map((h, i) => (
                                            <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                                <div
                                                    className="w-full rounded-t-sm bg-gradient-to-t from-indigo-600 to-indigo-400"
                                                    style={{ height: `${h}%`, opacity: 0.6 + (h / 100) * 0.4 }}
                                                />
                                                <span className="text-[9px] text-white/20">{i + 1}月</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* サイドチャート */}
                                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                                    <p className="mb-4 text-sm font-medium text-white/60">商談ステージ</p>
                                    <div className="space-y-3">
                                        {[
                                            { label: "リード", pct: 85, color: "bg-indigo-500" },
                                            { label: "提案", pct: 62, color: "bg-purple-500" },
                                            { label: "交渉", pct: 45, color: "bg-cyan-500" },
                                            { label: "成約", pct: 34, color: "bg-emerald-500" },
                                        ].map((stage, i) => (
                                            <div key={i}>
                                                <div className="mb-1 flex justify-between text-xs">
                                                    <span className="text-white/50">{stage.label}</span>
                                                    <span className="text-white/30">{stage.pct}%</span>
                                                </div>
                                                <div className="h-2 rounded-full bg-white/[0.05]">
                                                    <div
                                                        className={`h-full rounded-full ${stage.color}`}
                                                        style={{ width: `${stage.pct}%`, opacity: 0.7 }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* グロー効果 */}
                        <div
                            className="pointer-events-none absolute -inset-1 rounded-2xl opacity-20"
                            aria-hidden="true"
                            style={{
                                background: "linear-gradient(135deg, rgba(99,102,241,0.3), transparent 50%, rgba(6,182,212,0.2))",
                                filter: "blur(20px)",
                                zIndex: -1,
                            }}
                        />
                    </div>
                </FadeIn>
            </div>
        </section>
    );
};

DashboardPreview.displayName = "DashboardPreview";
export default DashboardPreview;