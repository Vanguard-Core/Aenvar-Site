"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/src/utils/cn";

type Direction = "up" | "down" | "left" | "right";

interface Props {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: Direction;
}

export default function FadeIn({
    children,
    className,
    delay = 0,
    direction = "up",
}: Props) {
    const variants = {
        up: { x: 0, y: 30 },
        down: { x: 0, y: -30 },
        left: { x: 30, y: 0 },
        right: { x: -30, y: 0 },
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                ...variants[direction],
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
            }}
            viewport={{
                once: true,
                margin: "-80px",
            }}
            transition={{
                duration: 0.65,
                delay,
                ease: "easeOut",
            }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}