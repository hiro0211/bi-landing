"use client";

import React from "react";

/**
 * フッターセクション
 */
const Footer: React.FC = () => {
    const links = [
        {
            title: "プロダクト",
            items: ["機能一覧", "料金プラン", "導入事例", "ロードマップ"],
        },
        {
            title: "リソース",
            items: ["ドキュメント", "APIリファレンス", "ブログ", "ヘルプセンター"],
        },
        {
            title: "会社情報",
            items: ["会社概要", "採用情報", "お問い合わせ", "プライバシーポリシー"],
        },
    ];

    return (
        <footer className="border-t border-white/[0.06] py-16 px-6">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-12 md:grid-cols-4">
                    {/* ロゴ・説明 */}
                    <div>
                        <div className="mb-4 text-xl font-bold text-white">
                            <span className="text-indigo-400">Insight</span>Flow
                        </div>
                        <p className="text-sm leading-relaxed text-white/40">
                            データを意思決定に変える、
                            次世代BIプラットフォーム。
                        </p>
                    </div>

                    {/* リンク群 */}
                    {links.map((group, i) => (
                        <div key={i}>
                            <h4 className="mb-4 text-sm font-semibold text-white/70">
                                {group.title}
                            </h4>
                            <ul className="space-y-2">
                                {group.items.map((item, j) => (
                                    <li key={j}>
                                        <a
                                            href="#"
                                            className="text-sm text-white/30 transition-colors hover:text-white/60"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* 区切り線 */}
                <div className="mt-12 border-t border-white/[0.06] pt-8">
                    <p className="text-center text-xs text-white/20">
                        © 2026 InsightFlow Inc. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

Footer.displayName = "Footer";
export default Footer;