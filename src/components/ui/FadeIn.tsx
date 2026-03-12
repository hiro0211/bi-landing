"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

/** FadeInのProps */
interface FadeInProps {
    /** 子要素 */
    children: React.ReactNode;
    /** 方向 */
    direction?: "up" | "down" | "left" | "right";
    /** 移動距離(px) */
    distance?: number;
    /** 遅延(秒) */
    delay?: number;
    /** アニメーション時間(秒) */
    duration?: number;
    /** 追加CSSクラス */
    className?: string;
}

/**
 * スクロールで出現するフェードインコンポーネント
 */
const FadeIn: React.FC<FadeInProps> = ({
    children,
    direction = "up",
    distance = 40,
    delay = 0,
    duration = 0.6,
    className = "",
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const directionMap = {
        up: { y: distance },
        down: { y: -distance },
        left: { x: distance },
        right: { x: -distance },
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, ...directionMap[direction] }}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
        >
            {children}
        </motion.div>
    );
};

FadeIn.displayName = "FadeIn";
export default FadeIn;