import Container from "@/src/components/ui/Container";
import SectionTitle from "@/src/components/ui/SectionTitle";
import CaseCard from "@/src/components/cards/CaseCard";
import { cases } from "@/src/content/cases";
import FadeIn from "@/src/components/motion/FadeIn";

export default function CasesSection() {
    return (
        <section className="py-24">
            <Container>
                <FadeIn>
                    <SectionTitle
                        subtitle="CASES"
                        title="Projetos que demonstram capacidade técnica"
                    />
                </FadeIn>
                <FadeIn delay={0.15}>
                    <div className="grid gap-6 lg:grid-cols-2">
                        {cases.map((item) => (
                            <CaseCard key={item.title} {...item} showButton={false} />
                        ))}
                    </div>
                </FadeIn>
            </Container>
        </section>
    );
}