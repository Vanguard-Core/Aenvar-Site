import Image from "next/image";
import Link from "next/link";
import { company } from "@/src/content/company";

export default function Logo() {
    return (
        <Link href="/" className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-2xl shadow-lg shadow-blue-600/30">
                <Image
                    src="/images/Logo_Aenvar.png"
                    alt={`${company.name} logo`}
                    fill
                    priority
                    sizes="44px"
                    className="object-cover"
                />

                <span className="pointer-events-none absolute inset-0 rounded-2xl border border-white/20" />
            </div>

            <div className="leading-tight">
                <div className="text-lg font-bold tracking-tight text-white">
                    {company.name}
                </div>

                <div className="text-xs text-slate-400">
                    Software Engineering
                </div>
            </div>
        </Link>
    );
}