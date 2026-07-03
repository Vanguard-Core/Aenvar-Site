import Container from "@/src/components/ui/Container";
import SectionTitle from "@/src/components/ui/SectionTitle";
import ServiceCard from "@/src/components/cards/ServiceCard";
import { services } from "@/src/content/services";

export const metadata = {
    title: "Serviços",
};

export default function ServicosPage() {
    return (
        <section className="py-24">
            <Container>
                <SectionTitle
                    subtitle="SERVIÇOS"
                    title="Desenvolvimento de soluções digitais sob medida"
                />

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
            </Container>
        </section>
    );
}