"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/src/components/common/Logo";
import Button from "@/src/components/ui/Button";
import { menu } from "@/src/content/menu";
import { whatsappLink } from "@/src/content/contact";

export default function MobileMenu() {
    const [open, setOpen] = useState(false);

    return (
        <div className="md:hidden">
            <button
                onClick={() => setOpen(true)}
                className="rounded-xl border border-white/10 p-2 text-white"
                aria-label="Abrir menu"
            >
                <Menu size={22} />
            </button>

            {open && (
                <div className="fixed inset-0 z-[999] bg-slate-950/95 p-6 backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                        <Logo />

                        <button
                            onClick={() => setOpen(false)}
                            className="rounded-xl border border-white/10 p-2 text-white"
                            aria-label="Fechar menu"
                        >
                            <X size={22} />
                        </button>
                    </div>

                    <nav className="mt-10 flex flex-col gap-5">
                        {menu.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="text-lg font-medium text-slate-200"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <Button href={whatsappLink()} className="mt-8 w-full">
                        Solicitar orçamento
                    </Button>
                </div>
            )}
        </div>
    );
}