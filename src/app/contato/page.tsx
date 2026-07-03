import { Mail, MapPin, MessageCircle } from "lucide-react";
import Container from "@/src/components/ui/Container";
import Card from "@/src/components/ui/Card";
import SectionTitle from "@/src/components/ui/SectionTitle";
import Button from "@/src/components/ui/Button";
import { company } from "@/src/content/company";
import { whatsappLink } from "@/src/content/contact";

export const metadata = {
  title: "Contato",
};

export default function ContatoPage() {
  return (
    <section className="py-24">
      <Container>
        <SectionTitle
          subtitle="CONTATO"
          title="Vamos conversar sobre seu projeto"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <MessageCircle className="text-cyan-300" size={30} />
            <h2 className="mt-5 text-xl font-bold text-white">WhatsApp</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Canal mais rápido para orçamento e alinhamento inicial.
            </p>
            <Button href={whatsappLink()} className="mt-7 w-full">
              Chamar no WhatsApp
            </Button>
          </Card>

          <Card>
            <Mail className="text-cyan-300" size={30} />
            <h2 className="mt-5 text-xl font-bold text-white">E-mail</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Envie detalhes do projeto para análise.
            </p>
            <a
              href={`mailto:${company.email}`}
              className="mt-7 block text-sm font-semibold text-cyan-300 hover:text-cyan-200"
            >
              {company.email}
            </a>
          </Card>

          <Card>
            <MapPin className="text-cyan-300" size={30} />
            <h2 className="mt-5 text-xl font-bold text-white">Localização</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Atendimento remoto e projetos para empresas em diferentes regiões.
            </p>
            <p className="mt-7 text-sm font-semibold text-white">
              {company.city}/{company.state}
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}