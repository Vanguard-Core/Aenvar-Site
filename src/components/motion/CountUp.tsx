"use client";

import { motion } from "framer-motion";

interface Props {
    value: string;
}

export default function CountUp({ value }: Props) {
    return (
        <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {value}
        </motion.span>
    );
}