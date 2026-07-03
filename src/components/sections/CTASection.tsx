import { ArrowRight } from "lucide-react";
import Button from "@/src/components/ui/Button";
import Container from "@/src/components/ui/Container";
import { whatsappLink } from "@/src/content/contact";
import FadeIn from "@/src/components/motion/FadeIn";

export default function CTASection() {
    return (
        <section className="py-24">
            <Container>
                <FadeIn delay={0.15}>
                    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-600/25 to-cyan-400/10 p-10 text-center shadow-2xl shadow-blue-950/40 lg:p-16">
                        <h2 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-white lg:text-5xl">
                            Vamos transformar sua ideia em um sistema profissional?
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                            Envie uma mensagem com o contexto do projeto e receba um direcionamento inicial.
                        </p>

                        <div className="mt-8 flex justify-center">
                            <Button href={whatsappLink()} className="gap-2">
                                Solicitar orçamento <ArrowRight size={18} />
                            </Button>
                        </div>
                    </div>
                </FadeIn>
            </Container>
        </section>
    );
}