import HoverScale from "@/src/components/motion/HoverScale"

interface Props {
  value: string;
  label: string;
}

export default function StatCard({ value, label }: Props) {
  return (
    <HoverScale>
      <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 text-center">
        <div className="text-3xl font-black text-white">
          {value}
        </div>

        <div className="mt-2 text-sm leading-6 text-slate-400">
          {label}
        </div>
      </div>
    </HoverScale>
  );
}