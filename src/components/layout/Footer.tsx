import Logo from "@/src/components/common/Logo";
import Container from "@/src/components/ui/Container";
import Button from "@/src/components/ui/Button";
import { company } from "@/src/content/company";
import { menu } from "@/src/content/menu";
import { whatsappLink } from "@/src/content/contact";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-slate-950/70">
            <Container>
                <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
                    <div>
                        <Logo />
                        <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                            {company.description}
                        </p>
                        <p className="mt-4 text-xs text-slate-500">
                            {company.city}/{company.state} • CNPJ: {company.cnpj}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white">Navegação</h3>
                        <div className="mt-4 flex flex-col gap-3">
                            {menu.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm text-slate-400 transition hover:text-white"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <a
                                href="/privacidade"
                                className="text-sm text-slate-400 transition hover:text-white"
                            >
                                Privacidade
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white">Contato</h3>
                        <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
                            <a href={`mailto:${company.email}`} className="hover:text-white">
                                {company.email}
                            </a>
                            <Button href={whatsappLink()} className="mt-2 w-fit px-5 py-2.5 text-sm">
                                WhatsApp
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 py-6 text-xs text-slate-500">
                    © {new Date().getFullYear()} {company.name}. Todos os direitos reservados.
                </div>
            </Container>
        </footer>
    );
}