"use client";

import React, { useState, useEffect, useRef } from "react";

/** BlurTextのProps */
interface BlurTextProps {
    /** 表示するテキスト */
    text: string;
    /** 開始遅延(ms) */
    delay?: number;
    /** 1文字あたりの遅延(ms) */
    charDelay?: number;
    /** ぼかし強度(px) */
    blurAmount?: number;
    /** 追加CSSクラス */
    className?: string;
}

/**
 * ぼかしから出現するテキストアニメーション
 * IntersectionObserverでビューポート内に入ったら発火
 */
const BlurText = React.forwardRef<HTMLDivElement, BlurTextProps>(
    ({ text, delay = 0, charDelay = 30, blurAmount = 10, className = "" }, ref) => {
        const [isVisible, setIsVisible] = useState(false);
        const innerRef = useRef<HTMLDivElement>(null);
        const resolvedRef = (ref as React.RefObject<HTMLDivElement>) || innerRef;
        const prefersReducedMotion = useRef(
            typeof window !== "undefined"
                ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
                : false
        );

        useEffect(() => {
            const el = innerRef.current;
            if (!el) return;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setIsVisible(true);
                },
                { threshold: 0.3 }
            );
            observer.observe(el);
            return () => observer.disconnect();
        }, []);

        // モーション軽減時は即座に表示
        const shouldAnimate = !prefersReducedMotion.current;

        return (
            <div ref={innerRef} className={className} aria-label={text}>
                {text.split("").map((char, i) => (
                    <span
                        key={i}
                        className="inline-block transition-all duration-500"
                        style={{
                            filter:
                                shouldAnimate && !isVisible ? `blur(${blurAmount}px)` : "blur(0px)",
                            opacity: shouldAnimate && !isVisible ? 0 : 1,
                            transform:
                                shouldAnimate && !isVisible ? "translateY(8px)" : "translateY(0)",
                            transitionDelay: shouldAnimate ? `${delay + i * charDelay}ms` : "0ms",
                        }}
                        aria-hidden="true"
                    >
                        {char === " " ? "\u00A0" : char}
                    </span>
                ))}
            </div>
        );
    }
);

BlurText.displayName = "BlurText";
export default BlurText;