"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/src/utils/cn";

interface Props {
    children: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    distance?: number;
}

export default function Floating({
    children,
    className,
    delay = 0,
    duration = 5,
    distance = 8,
}: Props) {
    return (
        <motion.div
            animate={{
                y: [0, -distance, 0],
            }}
            transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration,
                delay,
                ease: "easeInOut",
            }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}