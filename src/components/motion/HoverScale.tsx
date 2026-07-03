"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/src/utils/cn";

interface Props {
    children: ReactNode;
    className?: string;
}

export default function HoverScale({
    children,
    className,
}: Props) {
    return (
        <motion.div
            whileHover={{
                scale: 1.03,
                y: -6,
            }}
            transition={{
                duration: 0.25,
            }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}