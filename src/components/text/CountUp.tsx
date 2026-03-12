"use client";

import React, { useState, useEffect, useRef } from "react";

/** CountUpのProps */
interface CountUpProps {
    /** 目標値 */
    end: number;
    /** 開始値 */
    start?: number;
    /** アニメーション時間(ms) */
    duration?: number;
    /** 接頭辞 */
    prefix?: string;
    /** 接尾辞 */
    suffix?: string;
    /** 小数点以下桁数 */
    decimals?: number;
    /** 追加CSSクラス */
    className?: string;
}

/**
 * 数値カウントアップアニメーション
 * IntersectionObserverでビューポート内に入ったら発火
 */
const CountUp: React.FC<CountUpProps> = ({
    end,
    start = 0,
    duration = 2000,
    prefix = "",
    suffix = "",
    decimals = 0,
    className = "",
}) => {
    const [value, setValue] = useState(start);
    const ref = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);
    const prefersReducedMotion = useRef(
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false
    );

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;

                    // モーション軽減時は即座に最終値を表示
                    if (prefersReducedMotion.current) {
                        setValue(end);
                        return;
                    }

                    const startTime = performance.now();
                    const animate = (now: number) => {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // イージング: easeOutExpo
                        const eased = 1 - Math.pow(2, -10 * progress);
                        setValue(start + (end - start) * eased);
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.5 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [end, start, duration]);

    return (
        <span ref={ref} className={className}>
            {prefix}
            {value.toFixed(decimals)}
            {suffix}
        </span>
    );
};

CountUp.displayName = "CountUp";
export default CountUp;