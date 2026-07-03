import Container from "@/src/components/ui/Container";
import StatCard from "@/src/components/cards/StatCard";
import FadeIn from "@/src/components/motion/FadeIn";

const stats = [
    { value: "100%", label: "Código próprio" },
    { value: "Full Stack", label: "Frontend, backend e banco" },
    { value: "API First", label: "Integrações e sistemas escaláveis" },
    { value: "Sob medida", label: "Projetos alinhados ao negócio" },
];

export default function StatsSection() {
    return (
        <section className="py-20">
            <Container>
                <FadeIn delay={0.15}>
                    <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur md:grid-cols-4">
                        {stats.map((item) => (
                            <StatCard key={item.label} value={item.value} label={item.label} />
                        ))}
                    </div>
                </FadeIn>
            </Container>
        </section>
    );
}