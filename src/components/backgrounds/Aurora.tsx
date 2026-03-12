"use client";

import React, { useRef, useEffect } from "react";

/** Aurora背景のProps */
interface AuroraProps {
    /** 第1カラー */
    color1?: string;
    /** 第2カラー */
    color2?: string;
    /** 第3カラー */
    color3?: string;
    /** アニメーション速度 */
    speed?: number;
    /** ぼかし強度(px) */
    blur?: number;
    /** 不透明度(0-1) */
    opacity?: number;
    /** 追加CSSクラス */
    className?: string;
}

/**
 * オーロラ風のグラデーション背景アニメーション
 * CSS + will-changeで軽量に実装
 */
const Aurora: React.FC<AuroraProps> = ({
    color1 = "#4f46e5",
    color2 = "#7c3aed",
    color3 = "#06b6d4",
    speed = 8,
    blur = 80,
    opacity = 0.3,
    className = "",
}) => {
    const prefersReducedMotion = useRef(
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false

    );

    return (
        <div
            className={`absolute inset-0 overflow-hidden ${className}`}
            aria-hidden="true"
        >
            {/* オーブ1 */}
            <div
                className="absolute rounded-full"
                style={{
                    width: "60%",
                    height: "60%",
                    top: "-10%",
                    left: "-10%",
                    background: `radial-gradient(circle, ${color1}, transparent 70%)`,
                    filter: `blur(${blur}px)`,
                    opacity,
                    willChange: "transform",
                    animation: prefersReducedMotion.current
                        ? "none"
                        : `aurora-move-1 ${speed}s ease-in-out infinite alternate`,
                }}
            />
            {/* オーブ2 */}
            <div
                className="absolute rounded-full"
                style={{
                    width: "50%",
                    height: "50%",
                    top: "20%",
                    right: "-15%",
                    background: `radial-gradient(circle, ${color2}, transparent 70%)`,
                    filter: `blur(${blur}px)`,
                    opacity,
                    willChange: "transform",
                    animation: prefersReducedMotion.current
                        ? "none"
                        : `aurora-move-2 ${speed * 1.2}s ease-in-out infinite alternate`,
                }}
            />
            {/* オーブ3 */}
            <div
                className="absolute rounded-full"
                style={{
                    width: "45%",
                    height: "45%",
                    bottom: "-5%",
                    left: "30%",
                    background: `radial-gradient(circle, ${color3}, transparent 70%)`,
                    filter: `blur(${blur}px)`,
                    opacity,
                    willChange: "transform",
                    animation: prefersReducedMotion.current
                        ? "none"
                        : `aurora-move-3 ${speed * 0.9}s ease-in-out infinite alternate`,
                }}
            />
            <style>{`
        @keyframes aurora-move-1 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(15%, 10%) scale(1.1); }
        }
        @keyframes aurora-move-2 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-10%, 15%) scale(1.15); }
        }
        @keyframes aurora-move-3 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(10%, -10%) scale(1.05); }
        }
      `}</style>
        </div>
    );
};

Aurora.displayName = "Aurora";
export default Aurora;