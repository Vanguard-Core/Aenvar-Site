import { CheckCircle2 } from "lucide-react";
import Card from "@/src/components/ui/Card";
import HoverScale from "@/src/components/motion/HoverScale"
interface Props {
    icon: React.ElementType;
    title: string;
    description: string;
    items: string[];
}

export default function ServiceCard({
    icon: Icon,
    title,
    description,
    items,
}: Props) {
    return (
        <HoverScale>
            <Card>
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-cyan-300">
                    <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-white">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                    {description}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                    <ul className="space-y-3">
                        {items.map((item) => (
                            <li
                                key={item}
                                className="flex items-center gap-3 text-sm text-slate-300"
                            >
                                <CheckCircle2 size={17} className="text-cyan-400" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>
        </HoverScale>
    );
}