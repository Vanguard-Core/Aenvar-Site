import Container from "@/src/components/ui/Container";
import Card from "@/src/components/ui/Card";
import SectionTitle from "@/src/components/ui/SectionTitle";
import Button from "@/src/components/ui/Button";
import { company } from "@/src/content/company";
import { whatsappLink } from "@/src/content/contact";

export const metadata = {
    title: "Sobre",
};

export default function SobrePage() {
    return (
        <section className="py-24">
            <Container>
                <SectionTitle
                    subtitle="SOBRE"
                    title="Tecnologia aplicada para resolver problemas reais"
                />

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <Card>
                        <h2 className="text-2xl font-bold text-white">
                            Quem somos
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-slate-400">
                            A {company.name} desenvolve soluções digitais sob medida,
                            incluindo sistemas web, APIs, dashboards, integrações,
                            automações e plataformas administrativas.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-400">
                            O foco é entregar software com código próprio, arquitetura
                            organizada e alinhamento direto com as necessidades do negócio.
                        </p>

                        <Button href={whatsappLink()} className="mt-7">
                            Falar sobre um projeto
                        </Button>
                    </Card>

                    <Card>
                        <h2 className="text-2xl font-bold text-white">
                            Dados da empresa
                        </h2>

                        <div className="mt-5 space-y-4 text-sm text-slate-400">
                            <p>
                                <span className="font-semibold text-white">Nome:</span>{" "}
                                {company.name}
                            </p>

                            <p>
                                <span className="font-semibold text-white">Razão social:</span>{" "}
                                {company.legalName}
                            </p>

                            <p>
                                <span className="font-semibold text-white">CNPJ:</span>{" "}
                                {company.cnpj}
                            </p>

                            <p>
                                <span className="font-semibold text-white">Localização:</span>{" "}
                                {company.city}/{company.state}
                            </p>

                            <p>
                                <span className="font-semibold text-white">E-mail:</span>{" "}
                                {company.email}
                            </p>
                        </div>
                    </Card>
                </div>
            </Container>
        </section>
    );
}