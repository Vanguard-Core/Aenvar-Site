import Container from "@/src/components/ui/Container";
import Card from "@/src/components/ui/Card";
import SectionTitle from "@/src/components/ui/SectionTitle";
import { company } from "@/src/content/company";

export const metadata = {
    title: "Política de Privacidade",
};

export default function PrivacidadePage() {
    return (
        <section className="py-24">
            <Container>
                <SectionTitle
                    subtitle="PRIVACIDADE"
                    title="Política de Privacidade"
                />

                <Card className="mx-auto max-w-4xl">
                    <div className="space-y-6 text-sm leading-7 text-slate-400">
                        <p>
                            A {company.name} respeita sua privacidade e se compromete a
                            proteger as informações enviadas por meio deste site.
                        </p>

                        <p>
                            Os dados informados em canais de contato, como nome, e-mail,
                            telefone ou mensagem, serão utilizados apenas para retorno,
                            atendimento e análise de solicitações relacionadas aos serviços
                            prestados.
                        </p>

                        <p>
                            Este site pode coletar informações técnicas básicas de navegação,
                            como endereço IP, tipo de dispositivo, navegador e páginas
                            acessadas, com a finalidade de melhorar a experiência do usuário,
                            segurança e desempenho.
                        </p>

                        <p>
                            A {company.name} não vende, compartilha ou comercializa dados
                            pessoais com terceiros, salvo quando necessário para cumprimento
                            legal ou operação essencial dos serviços contratados.
                        </p>

                        <p>
                            O titular dos dados pode solicitar atualização, correção ou
                            exclusão de informações pessoais entrando em contato pelo e-mail:
                            <span className="font-semibold text-white"> {company.email}</span>.
                        </p>

                        <p>
                            Esta política poderá ser atualizada periodicamente para refletir
                            melhorias, mudanças legais ou ajustes nos serviços oferecidos.
                        </p>
                    </div>
                </Card>
            </Container>
        </section>
    );
}