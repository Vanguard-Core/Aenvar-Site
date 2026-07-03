import Container from "@/src/components/ui/Container";
import SectionTitle from "@/src/components/ui/SectionTitle";
import CaseCard from "@/src/components/cards/CaseCard";
import { cases } from "@/src/content/cases";

export const metadata = {
    title: "Cases",
};

export default function CasesPage() {
    return (
        <section className="py-24">
            <Container>
                <SectionTitle
                    subtitle="CASES"
                    title="Projetos desenvolvidos com foco em solução real"
                />

                <div className="grid gap-6 lg:grid-cols-2">
                    {cases.map((item) => (
                        <CaseCard key={item.title} {...item} />
                    ))}
                </div>
            </Container>
        </section>
    );
}