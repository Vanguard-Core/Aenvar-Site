import {
    BrainCircuit,
    Building2,
    Code2,
    Gauge,
    Map,
    ShoppingCart,
} from "lucide-react";
import Container from "@/src/components/ui/Container";
import FadeIn from "@/src/components/motion/FadeIn";

const specialties = [
    { icon: Building2, label: "Sistemas corporativos" },
    { icon: Map, label: "Gestão e mapas" },
    { icon: ShoppingCart, label: "E-commerce" },
    { icon: BrainCircuit, label: "IA e visão computacional" },
    { icon: Code2, label: "APIs e integrações" },
    { icon: Gauge, label: "Dashboards" },
];

export default function SpecialtiesSection() {
    return (
        <section className="-mt-8 pb-16">
            <Container>
                <FadeIn delay={0.15}>
                    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
                        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
                            {specialties.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                                    >
                                        <Icon size={18} className="text-cyan-300" />
                                        {item.label}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </FadeIn>
            </Container>
        </section>
    );
}