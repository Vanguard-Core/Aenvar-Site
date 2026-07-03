const stats = [
    { value: "100%", label: "Código próprio" },
    { value: "Full", label: "Stack" },
    { value: "API", label: "First" },
];

export default function HeroStats() {
    return (
        <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {stats.map((item) => (
                <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur"
                >
                    <div className="text-xl font-bold text-white">{item.value}</div>
                    <div className="mt-1 text-xs text-slate-400">{item.label}</div>
                </div>
            ))}
        </div>
    );
}