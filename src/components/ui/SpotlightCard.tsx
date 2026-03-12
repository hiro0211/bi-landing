"use client";

import React, { useState, useRef } from "react";

/** SpotlightCardのProps */
interface SpotlightCardProps {
    /** カード内コンテンツ */
    children: React.ReactNode;
    /** スポットライトカラー */
    spotlightColor?: string;
    /** スポットライトサイズ(px) */
    spotlightSize?: number;
    /** 追加CSSクラス */
    className?: string;
    /** 追加スタイル */
    style?: React.CSSProperties;
}

/**
 * マウス追従スポットライト付きカード
 */
const SpotlightCard: React.FC<SpotlightCardProps> = ({
    children,
    spotlightColor = "rgba(99, 102, 241, 0.15)",
    spotlightSize = 250,
    className = "",
    style,
}) => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const prefersReducedMotion = useRef(
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false
    );

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (prefersReducedMotion.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div
            className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-colors duration-300 hover:border-white/20 ${className}`}
            style={style}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* スポットライト */}
            <div
                className="pointer-events-none absolute transition-opacity duration-300"
                aria-hidden="true"
                style={{
                    left: mousePos.x - spotlightSize / 2,
                    top: mousePos.y - spotlightSize / 2,
                    width: spotlightSize,
                    height: spotlightSize,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${spotlightColor}, transparent 70%)`,
                    opacity: isHovered ? 1 : 0,
                    willChange: "transform, opacity",
                }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
};

SpotlightCard.displayName = "SpotlightCard";
export default SpotlightCard;