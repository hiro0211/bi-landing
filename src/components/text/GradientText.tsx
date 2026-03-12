"use client";

import React from "react";

/** GradientTextのProps */
interface GradientTextProps {
    /** 表示するテキスト */
    text: string;
    /** グラデーションカラー配列 */
    colors?: string[];
    /** アニメーション速度(秒) */
    speed?: number;
    /** 追加CSSクラス */
    className?: string;
}

/**
 * アニメーションするグラデーションテキスト
 */
const GradientText: React.FC<GradientTextProps> = ({
    text,
    colors = ["#818cf8", "#c084fc", "#22d3ee", "#818cf8"],
    speed = 3,
    className = "",
}) => (
    <span
        className={`inline-block bg-clip-text text-transparent ${className}`}
        style={{
            backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
            backgroundSize: "200% auto",
            animation: `gradient-flow ${speed}s linear infinite`,
        }}
    >
        {text}
    </span>
);

GradientText.displayName = "GradientText";
export default GradientText;