import {
    Activity,
    Bot,
    Car,
    Code2,
    Database,
    LineChart,
    MapPin,
    ShoppingBag,
} from "lucide-react";
import FloatingFeature from "@/src/components/illustrations/FloatingFeature";

export default function DashboardIllustration() {
    return (
        <div className="relative mx-auto w-full max-w-2xl">
            <div className="absolute -inset-8 rounded-full bg-blue-600/20 blur-3xl" />

            <FloatingFeature
                icon={Car}
                label="Frotas"
                className="-left-3 top-16"
                delay={0}
            />

            <FloatingFeature
                icon={Bot}
                label="IA"
                className="-right-3 top-32"
                delay={0.4}
            />

            <FloatingFeature
                icon={ShoppingBag}
                label="E-commerce"
                className="bottom-12 -left-2"
                delay={0.8}
            />

            <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 shadow-2xl shadow-blue-950/70 backdrop-blur-xl">
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70">
                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                        <div className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded-full bg-red-400" />
                            <span className="h-3 w-3 rounded-full bg-yellow-400" />
                            <span className="h-3 w-3 rounded-full bg-green-400" />
                        </div>

                        <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                            aenvar.dashboard
                        </div>
                    </div>

                    <div className="grid gap-4 p-5">
                        <div className="grid gap-4 md:grid-cols-3">
                            {[
                                { label: "APIs", value: "24", icon: Code2 },
                                { label: "Dados", value: "18k", icon: Database },
                                { label: "Status", value: "99%", icon: Activity },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                                    >
                                        <Icon className="mb-3 text-cyan-300" size={20} />
                                        <div className="text-2xl font-bold text-white">
                                            {item.value}
                                        </div>
                                        <div className="text-xs text-slate-400">
                                            {item.label}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                            <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">
                                <div className="mb-4 flex items-center justify-between">
                                    <div>
                                        <div className="font-semibold text-white">
                                            Rotas e Operações
                                        </div>
                                        <div className="text-xs text-slate-400">
                                            Gestão, mapas e indicadores
                                        </div>
                                    </div>

                                    <MapPin className="text-cyan-300" />
                                </div>

                                <div className="relative h-40 overflow-hidden rounded-xl border border-white/10 bg-slate-950/70">
                                    <div className="absolute left-6 top-8 h-3 w-3 rounded-full bg-cyan-300 shadow-lg shadow-cyan-400/50" />
                                    <div className="absolute right-10 top-12 h-3 w-3 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50" />
                                    <div className="absolute bottom-8 left-24 h-3 w-3 rounded-full bg-cyan-300 shadow-lg shadow-cyan-400/50" />

                                    <div className="absolute left-8 top-10 h-[2px] w-44 rotate-12 bg-gradient-to-r from-cyan-300 to-blue-500" />
                                    <div className="absolute bottom-14 left-28 h-[2px] w-40 -rotate-12 bg-gradient-to-r from-blue-500 to-cyan-300" />
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                                <LineChart className="mb-4 text-blue-300" />

                                <div className="space-y-3">
                                    <div className="h-3 w-full rounded-full bg-slate-800">
                                        <div className="h-3 w-[88%] rounded-full bg-blue-500" />
                                    </div>
                                    <div className="h-3 w-full rounded-full bg-slate-800">
                                        <div className="h-3 w-[74%] rounded-full bg-cyan-400" />
                                    </div>
                                    <div className="h-3 w-full rounded-full bg-slate-800">
                                        <div className="h-3 w-[94%] rounded-full bg-blue-400" />
                                    </div>
                                </div>

                                <p className="mt-5 text-sm text-slate-400">
                                    Métricas de negócio em tempo real.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}