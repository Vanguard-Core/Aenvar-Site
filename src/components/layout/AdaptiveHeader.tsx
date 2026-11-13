"use client";

import { usePathname } from "next/navigation";
import Header from "@/src/components/layout/Header";

export default function AdaptiveHeader() {
    const pathname = usePathname();
    return pathname === "/" ? null : <Header />;
}
