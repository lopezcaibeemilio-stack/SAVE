
"use client";

interface Props {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  animated?: boolean;
  className?: string;
}

const sizes = {
  sm: { icon: 32, text: "text-sm", sub: "text-[10px]" },
  md: { icon: 40, text: "text-lg", sub: "text-xs" },
  lg: { icon: 56, text: "text-2xl", sub: "text-sm" },
  xl: { icon: 80, text: "text-4xl", sub: "text-base" },
};

export default function SAVELogo({ size = "md", showText = true, animated = false, className = "" }: Props) {
  const s = sizes[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`relative flex-shrink-0 ${animated ? "animate-pulse" : ""}`} style={{ width: s.icon, height: s.icon }}>
        <svg width={s.icon} height={s.icon} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm drop-shadow-[#00B4D8]/20">
          <defs>
            <linearGradient id="saveGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00B4D8" />
              <stop offset="100%" stopColor="#06D6A0" />
            </linearGradient>
          </defs>

          <path d="M50 4L90 22V50C90 73 72 92 50 97C28 92 10 73 10 50V22L50 4Z" fill="url(#saveGrad)" opacity="0.15" />
          <path d="M50 8L86 24V50C86 70.5 70 88 50 92.5C30 88 14 70.5 14 50V24L50 8Z" fill="#131C31" stroke="#00B4D8" strokeWidth="2.5" />

          <path d="M50 22L72 38V54C72 66 62 78 50 81.5C38 78 28 66 28 54V38L50 22Z" fill="#1A2744" stroke="#00B4D8" strokeWidth="1.5" />

          <path d="M44 45L50 38L56 45" stroke="#00B4D8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="50" y1="38" x2="50" y2="58" stroke="#00B4D8" strokeWidth="3" strokeLinecap="round" />

          <circle cx="42" cy="62" r="5" fill="none" stroke="#00B4D8" strokeWidth="1.5" opacity="0.5" />
          <circle cx="58" cy="62" r="5" fill="none" stroke="#00B4D8" strokeWidth="1.5" opacity="0.5" />
          <circle cx="42" cy="62" r="2" fill="#00B4D8" opacity="0.4" />
          <circle cx="58" cy="62" r="2" fill="#00B4D8" opacity="0.4" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`font-heading font-extrabold tracking-tight text-[#F1F5F9] ${s.text}`}>SAVE</span>
          <span className={`font-medium text-[#00B4D8] ${s.sub} leading-tight`}>Sistema de Alerta<br />y Valoración del Estudiante</span>
        </div>
      )}
    </div>
  );
}
