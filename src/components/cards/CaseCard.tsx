import {
    ArrowRight,
    ShoppingBag,
    Truck,
    BarChart3,
    Code2,
    LucideIcon,
    Check,
} from "lucide-react";

import Card from "@/src/components/ui/Card";
import Button from "@/src/components/ui/Button";
import Badge from "@/src/components/badges/Badge";
import HoverScale from "@/src/components/motion/HoverScale";
import { whatsappLink } from "@/src/content/contact";

interface Props {
    title: string;
    category: string;
    description: string;
    techs: string[];
    features?: string[];
    icon?: LucideIcon;
    showButton?: boolean;
}

export default function CaseCard({
    title,
    category,
    description,
    techs,
    features = [],
    icon: Icon = Code2,
    showButton = true,
}: Props) {
    return (
        <HoverScale>
            <Card className="flex h-full flex-col p-7">

                <div className="flex gap-5">

                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-blue-500/10">
                        <Icon
                            size={38}
                            className="text-cyan-300"
                        />
                    </div>

                    <div className="flex-1">

                        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                            {category}
                        </span>

                        <h3 className="mt-2 text-3xl font-bold text-white">
                            {title}
                        </h3>

                        <p className="mt-4 leading-8 text-slate-400">
                            {description}
                        </p>

                    </div>

                </div>

                {features.length > 0 && (
                    <>
                        <div className="my-8 border-t border-white/10" />

                        <div className="grid grid-cols-2 gap-4">

                            {features.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2 text-sm text-slate-300"
                                >
                                    <Check
                                        size={16}
                                        className="text-cyan-400"
                                    />
                                    {item}
                                </div>
                            ))}

                        </div>
                    </>
                )}

                <div className="mt-8 flex flex-wrap gap-2">

                    {techs.map((tech) => (
                        <Badge
                            key={tech}
                            variant="soft"
                        >
                            {tech}
                        </Badge>
                    ))}

                </div>

                {showButton && (

                    <div className="mt-8">

                        <Button
                            href={whatsappLink()}
                            className="gap-2"
                        >
                            Quero um projeto assim
                            <ArrowRight size={16} />
                        </Button>

                    </div>

                )}

            </Card>
        </HoverScale>
    );
}