"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function Reveal({ children }: Props) {
    return (
        <motion.div
            variants={{
                hidden: {
                    opacity: 0,
                    y: 25,
                },
                visible: {
                    opacity: 1,
                    y: 0,
                },
            }}
            transition={{
                duration: 0.55,
            }}
        >
            {children}
        </motion.div>
    );
}