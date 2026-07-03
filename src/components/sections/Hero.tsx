import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/src/components/ui/Container";
import Button from "@/src/components/ui/Button";
import { company } from "@/src/content/company";
import { whatsappLink } from "@/src/content/contact";
import HeroBackground from "@/src/components/illustrations/HeroBackground";
import DashboardIllustration from "@/src/components/illustrations/DashboardIllustration";
import HeroStats from "@/src/components/illustrations/HeroStats";
import FadeIn from "@/src/components/motion/FadeIn";

export default function Hero() {
    return (
        <section className="relative overflow-hidden py-20 lg:py-28">
            <HeroBackground />
            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
                    <FadeIn>

                        <div>
                            <div className="mb-6 inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-200">
                                Software Engineering • Cloud • AI
                            </div>

                            <h1 className="max-w-3xl text-5xl font-black tracking-tight text-white md:text-6xl lg:text-7xl">
                                Desenvolvimento de software sob medida.
                            </h1>

                            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                                {company.description}
                            </p>

                            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                <Button href={whatsappLink()} className="gap-2">
                                    Solicitar orçamento <ArrowRight size={18} />
                                </Button>

                                <Button
                                    href="/cases"
                                    className="border border-white/10 bg-white/5 hover:bg-white/10 hover:shadow-none"
                                >
                                    Ver projetos
                                </Button>
                            </div>

                            <div className="mt-8 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
                                {["Sistemas Web", "APIs", "Dashboards"].map((item) => (
                                    <div key={item} className="flex items-center gap-2">
                                        <CheckCircle2 size={18} className="text-cyan-400" />
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <HeroStats />
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.15}>
                        <DashboardIllustration />
                    </FadeIn>
                </div>
            </Container>
        </section>
    );
}