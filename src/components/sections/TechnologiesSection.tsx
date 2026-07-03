import Container from "@/src/components/ui/Container";
import SectionTitle from "@/src/components/ui/SectionTitle";
import { technologies } from "@/src/content/technologies";
import FadeIn from "@/src/components/motion/FadeIn";
import Badge from "@/src/components/badges/Badge";

export default function TechnologiesSection() {
    return (
        <section className="py-24">
            <Container>
                <FadeIn>
                    <SectionTitle
                        subtitle="TECNOLOGIAS"
                        title="Stack moderna para projetos escaláveis"
                    />
                </FadeIn>
                <FadeIn delay={0.15}>
                    <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
                        {technologies.map((tech) => (
                            <Badge
                                key={tech}
                                variant="tech"
                            >
                                {tech}
                            </Badge>
                        ))}
                    </div>
                </FadeIn>
            </Container>
        </section>
    );
}