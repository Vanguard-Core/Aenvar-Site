import Container from "@/src/components/ui/Container";
import SectionTitle from "@/src/components/ui/SectionTitle";
import FadeIn from "@/src/components/motion/FadeIn";

const steps = [
    ["01", "Diagnóstico", "Entendimento do problema, objetivos, usuários e regras do negócio."],
    ["02", "Planejamento", "Definição do escopo, tecnologias, etapas e prioridades."],
    ["03", "Desenvolvimento", "Construção incremental com validações durante o processo."],
    ["04", "Entrega", "Deploy, ajustes finais, documentação e suporte inicial."],
];

export default function ProcessSection() {
    return (
        <section className="py-24">
            <Container>
                <FadeIn>
                    <SectionTitle subtitle="PROCESSO" title="Como o projeto sai do papel" />
                </FadeIn>
                <FadeIn delay={0.15}>

                    <div className="grid gap-6 lg:grid-cols-4">
                        {steps.map(([number, title, desc]) => (
                            <div key={number} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                                <div className="text-sm font-bold text-cyan-300">{number}</div>
                                <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-400">{desc}</p>
                            </div>
                        ))}
                    </div>
                </FadeIn>
            </Container>
        </section>
    );
}