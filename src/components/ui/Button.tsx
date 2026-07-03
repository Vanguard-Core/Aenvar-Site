import Link from "next/link";
import { cn } from "@/src/utils/cn";

interface Props {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    className?: string;
}

export default function Button({
    children,
    href,
    onClick,
    className,
}: Props) {

    const classes = cn(
        "inline-flex items-center justify-center",
        "rounded-xl",
        "bg-blue-600",
        "px-6 py-3",
        "font-semibold",
        "text-white",
        "transition-all",
        "duration-300",
        "hover:bg-blue-500",
        "hover:scale-105",
        "hover:shadow-xl",
        "hover:shadow-blue-600/40",
        className
    );

    if (href)
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );

    return (
        <button onClick={onClick} className={classes}>
            {children}
        </button>
    );
}