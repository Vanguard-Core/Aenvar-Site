import { ReactNode } from "react";
import { cn } from "@/src/utils/cn";

interface Props {
    children: ReactNode;
    className?: string;
}

export default function Card({
    children,
    className,
}: Props) {
    return (
        <div
            className={cn(
                "rounded-3xl",
                "border",
                "border-slate-800",
                "bg-slate-900/70",
                "backdrop-blur-md",
                "p-8",
                "transition-all",
                "duration-300",
                "hover:-translate-y-2",
                "hover:border-blue-500",
                "hover:shadow-2xl",
                "hover:shadow-blue-600/20",
                className
            )}
        >
            {children}
        </div>
    );
}