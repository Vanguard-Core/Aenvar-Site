import { useId } from "react";

const paths = [
  "M60 12 106 102H86L60 51 34 102H14L60 12Z",
  "M41 75h38l9 17H32l9-17Z",
];

export default function AenvarMark({
  className,
  traceClassName,
  fillClassName,
}: {
  className?: string;
  traceClassName?: string;
  fillClassName?: string;
}) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className} fill="none">
      <defs>
        <linearGradient id={gradientId} x1="60" y1="12" x2="60" y2="102" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <g className={fillClassName} fill={`url(#${gradientId})`}>
        {paths.map((path) => <path key={path} d={path} />)}
      </g>
      {traceClassName && (
        <g className={traceClassName} stroke="#7dd3fc" strokeWidth="1.6" strokeLinejoin="round">
          {paths.map((path) => <path key={path} d={path} pathLength="1" />)}
        </g>
      )}
    </svg>
  );
}
