import Logo from "@/src/components/common/Logo";
import Button from "@/src/components/ui/Button";
import Container from "@/src/components/ui/Container";
import MobileMenu from "@/src/components/layout/MobileMenu";
import { menu } from "@/src/content/menu";
import { whatsappLink } from "@/src/content/contact";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/75 backdrop-blur-xl">
            <Container>
                <div className="flex h-20 items-center justify-between">
                    <Logo />

                    <nav className="hidden items-center gap-8 md:flex">
                        {menu.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-slate-300 transition hover:text-white"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden md:block">
                        <Button href={whatsappLink()} className="px-5 py-2.5 text-sm">
                            Solicitar orçamento
                        </Button>
                    </div>

                    <MobileMenu />
                </div>
            </Container>
        </header>
    );
}