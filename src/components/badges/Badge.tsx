import { ReactNode } from "react";
import { cn } from "@/src/utils/cn";

type BadgeVariant = "default" | "tech" | "soft" | "outline";

interface Props {
    children: ReactNode;
    variant?: BadgeVariant;
    className?: string;
}

export default function Badge({
    children,
    variant = "default",
    className,
}: Props) {
    const variants = {
        default:
            "border-white/10 bg-white/[0.04] text-slate-300",
        tech:
            "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
        soft:
            "border-blue-400/20 bg-blue-500/10 text-blue-200",
        outline:
            "border-white/10 bg-transparent text-slate-300",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                "transition hover:border-cyan-400/40 hover:text-white",
                variants[variant],
                className
            )}
        >
            {children}
        </span>
    );
}