import { LucideIcon } from "lucide-react";
import Floating from "@/src/components/motion/Floating";
import { cn } from "@/src/utils/cn";

interface Props {
    icon: LucideIcon;
    label: string;
    className?: string;
    delay?: number;
    duration?: number;
}

export default function FloatingFeature({
    icon: Icon,
    label,
    className,
    delay = 0,
    duration = 5,
}: Props) {
    return (
        <Floating
            delay={delay}
            duration={duration}
            distance={6}
            className={cn("absolute z-20 hidden lg:block", className)}
        >
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-200 shadow-xl shadow-blue-950/40 backdrop-blur-xl">
                <Icon size={16} className="text-cyan-300" />
                {label}
            </div>
        </Floating>
    );
}