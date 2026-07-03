import Container from "@/src/components/ui/Container";
import SectionTitle from "@/src/components/ui/SectionTitle";
import ServiceCard from "@/src/components/cards/ServiceCard";
import { services } from "@/src/content/services";
import FadeIn from "@/src/components/motion/FadeIn";

export default function ServicesSection() {
    return (
        <section className="py-24">
            <Container>
                <FadeIn>
                    <SectionTitle
                        subtitle="SERVIÇOS"
                        title="Soluções digitais para diferentes necessidades"
                    />
                </FadeIn>
                <FadeIn delay={0.15}>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => (
                            <ServiceCard
                                key={service.title}
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                                items={service.items}
                            />
                        ))}
                    </div>
                </FadeIn>
            </Container>
        </section>
    );
}