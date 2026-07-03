import Link from "next/link";
import { company } from "@/src/content/company";

export default function Logo() {
    return (
        <Link href="/" className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 shadow-lg shadow-blue-600/30">
                <span className="text-xl font-black text-white">S</span>
                <span className="absolute inset-0 rounded-2xl border border-white/20" />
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