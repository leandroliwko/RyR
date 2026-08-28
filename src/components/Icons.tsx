/* Iconografía propia de VOLTIX — SVG inline, trazo 1.8 */
import { useStore } from "../store";

type P = { className?: string };
const S = ({ className = "w-5 h-5", children, viewBox = "0 0 24 24" }: P & { children: React.ReactNode; viewBox?: string }) => (
  <svg className={className} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const Bolt = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.6 2 5 14.2h5.1L8.7 22l8.9-12.6h-5.2L13.6 2Z" />
  </svg>
);

export const IcCocina = ({ className }: P) => (
  <S className={className}><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" /><path d="M2.5 12h19" /><path d="M9 12V9.5a3 3 0 0 1 6 0V12" /><path d="M12 6.5V5" /></S>
);
export const IcDesayuno = ({ className }: P) => (
  <S className={className}><path d="M5 9h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V9Z" /><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2" /><path d="M8 5.5c0-1 .8-1 .8-2M11.5 5.5c0-1 .8-1 .8-2" /></S>
);
export const IcClima = ({ className }: P) => (
  <S className={className}><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /><circle cx="12" cy="12" r="2.4" /></S>
);
export const IcCuidado = ({ className }: P) => (
  <S className={className}><path d="M3.5 10.5A5.5 5.5 0 0 1 14 7l4.5 1.5a2 2 0 0 1 0 3.8L9 15.5" /><path d="M9 15.5 8 20h4.5l.8-3.6" /><path d="M5 10.5h4" /></S>
);
export const IcLimpieza = ({ className }: P) => (
  <S className={className}><circle cx="12" cy="13" r="7.5" /><circle cx="12" cy="13" r="3" /><path d="M12 5.5V4M17 7l1-1.5" /></S>
);
export const IcLavanderia = ({ className }: P) => (
  <S className={className}><rect x="4" y="3" width="16" height="18" rx="2.5" /><circle cx="12" cy="13" r="4.5" /><path d="M8.7 13c1.1-1 2.2 1 3.3 0s2.2 1 3.3 0" /><path d="M7 6.5h2" /></S>
);

export const CATEGORY_ICON: Record<string, (p: P) => React.ReactElement> = {
  cocina: IcCocina, desayuno: IcDesayuno, climatizacion: IcClima,
  cuidado: IcCuidado, limpieza: IcLimpieza, lavanderia: IcLavanderia,
};

export const IcStar = ({ className = "w-4 h-4", filled = true }: P & { filled?: boolean }) => (
  <svg className={className} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6L12 16.8 6.6 19.7l1.1-6-4.5-4.3 6.1-.8L12 3Z" />
  </svg>
);

export const IcCart = ({ className }: P) => (
  <S className={className}><path d="M3.5 4h2l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.3L20.5 8H6.3" /><circle cx="10" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></S>
);

export const IcSparkles = ({ className }: P) => (
  <S className={className}><path d="M12 4.5 13.8 10 19.5 12l-5.7 2L12 19.5 10.2 14 4.5 12l5.7-2L12 4.5Z" /><path d="M19 4v3M17.5 5.5h3M6 17.5v2.5M4.8 18.8h2.5" /></S>
);

export const IcSearch = ({ className }: P) => (
  <S className={className}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-3.4-3.4" /></S>
);

export const IcClose = ({ className }: P) => (
  <S className={className}><path d="M6 6l12 12M18 6 6 18" /></S>
);

export const IcArrow = ({ className }: P) => (
  <S className={className}><path d="M4 12h15M13 6l6 6-6 6" /></S>
);

export const IcCheck = ({ className }: P) => (
  <S className={className}><path d="m4.5 12.5 5 5L19.5 7" /></S>
);

export const IcShare = ({ className }: P) => (
  <S className={className}><circle cx="6" cy="12" r="2.6" /><circle cx="17.5" cy="5.5" r="2.6" /><circle cx="17.5" cy="18.5" r="2.6" /><path d="m8.4 10.7 6.8-4M8.4 13.3l6.8 4" /></S>
);

export const IcLink = ({ className }: P) => (
  <S className={className}><path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.24 4.24 0 0 0-6-6l-1.5 1.5" /><path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.24 4.24 0 0 0 6 6L12.5 17.5" /></S>
);

export const IcWhatsApp = ({ className = "w-5 h-5" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.7 4.8-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.8l.4-.5a.5.5 0 0 0 0-.5L9.4 7.6c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.4 11.4 0 0 0 4.4 3.9 14.7 14.7 0 0 0 1.5.5 3.5 3.5 0 0 0 1.6.1 2.6 2.6 0 0 0 1.7-1.2 2 2 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3Z" />
  </svg>
);
export const IcTelegram = ({ className = "w-5 h-5" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.7 3.3 2.9 10.6c-.9.4-.8 1.6.1 1.9l4.7 1.5 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.8 3.5c.7.5 1.7.1 1.8-.7l2.2-15.6c.1-.8-.6-1.4-1.1-1.4ZM9.4 13.4l8.3-7.6c.2-.2.5.1.3.3l-6.7 6.4-.3 2.9-1.6-2Z" />
  </svg>
);
export const IcX = ({ className = "w-5 h-5" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.7 3H21l-7.2 8.3L22.2 21h-6.6l-5.2-6.2L4.5 21H1.2l7.7-8.9L1.8 3h6.8l4.7 5.7L17.7 3Zm-1.2 16h1.8L7.7 4.9H5.8L16.5 19Z" />
  </svg>
);

export const IcTrash = ({ className }: P) => (
  <S className={className}><path d="M4 7h16M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M6.5 7l.8 12a1.6 1.6 0 0 0 1.6 1.5h6.2a1.6 1.6 0 0 0 1.6-1.5l.8-12" /><path d="M10 11v6M14 11v6" /></S>
);

export const IcBox = ({ className }: P) => (
  <S className={className}><path d="m12 2.5 8 4v11l-8 4-8-4v-11l8-4Z" /><path d="m4 6.5 8 4 8-4M12 10.5v11" /></S>
);

export const IcGrid = ({ className }: P) => (
  <S className={className}><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></S>
);

export const IcGear = ({ className }: P) => (
  <S className={className}><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M18.5 5.5l-1.9 1.9M7.4 16.6l-1.9 1.9" /></S>
);

export const IcUpload = ({ className }: P) => (
  <S className={className}><path d="M12 16V4M7 9l5-5 5 5" /><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></S>
);

export const IcEye = ({ className }: P) => (
  <S className={className}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></S>
);

export const IcChevron = ({ className }: P) => (
  <S className={className}><path d="m6 9 6 6 6-6" /></S>
);

export const IcImage = ({ className }: P) => (
  <S className={className}><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="m5 19 5.5-5.5a1.5 1.5 0 0 1 2.1 0L17 18M14.5 15.5l1.4-1.4a1.5 1.5 0 0 1 2.1 0l2.5 2.4" /></S>
);

export const IcPlus = ({ className }: P) => (
  <S className={className}><path d="M12 5v14M5 12h14" /></S>
);

export const IcMinus = ({ className }: P) => (
  <S className={className}><path d="M5 12h14" /></S>
);

/* ---- Identidad: muestra el logo cargado en cPanel o el lockup VOLTIX ---- */
export function LogoMark({ compact = false, imgClass = "h-10" }: { compact?: boolean; imgClass?: string }) {
  const { logo } = useStore();
  if (logo) {
    return <img src={logo} alt="VOLTIX" className={`w-auto object-contain select-none drop-shadow-[0_0_18px_rgba(255,107,0,0.25)] ${imgClass}`} />;
  }
  return (
    <>
      <span className={`grid place-items-center rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 text-night-900 shadow-[0_0_24px_rgba(255,107,0,0.45)] ${compact ? "w-9 h-9" : "w-10 h-10"}`}>
        <Bolt className={compact ? "w-5 h-5" : "w-6 h-6"} />
      </span>
      <span className={`font-display font-700 leading-none tracking-tight ${compact ? "text-sm" : "text-lg"}`}>
        VOLT<span className="text-ember-400">IX</span>
        {!compact && (
          <span className="block text-[10px] font-body font-500 tracking-[0.28em] text-mist-500 uppercase">Electrodomésticos</span>
        )}
      </span>
    </>
  );
}
