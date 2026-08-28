import { useEffect, useState } from "react";
import { CATEGORIES, fmtPrice, Product } from "../data";
import { shareTextFor, shareUrlFor, useStore } from "../store";
import {
  IcCart, IcClose, IcLink, IcMinus, IcPlus, IcShare, IcSparkles, IcStar,
  IcTelegram, IcWhatsApp, IcX, IcImage, IcCheck,
} from "./Icons";

export function ProductModal() {
  const { activeProduct: p, closeProduct, addToCart, toast } = useStore();
  const [shot, setShot] = useState(0);
  const [qty, setQty] = useState(1);
  const [specsOpen, setSpecsOpen] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => { setShot(0); setQty(1); setShareOpen(false); }, [p?.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeProduct(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeProduct]);

  if (!p) return null;

  const cat = CATEGORIES.find((c) => c.id === p.categoryId);
  const current = p.shots[shot] ?? p.shots[0];
  const url = shareUrlFor(p);
  const text = shareTextFor(p);
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={`Ficha de ${p.name}`}>
      <button className="absolute inset-0 bg-night-950/80 backdrop-blur-md cursor-default" onClick={closeProduct} aria-label="Cerrar ficha" />

      <div className="relative glass-deep rounded-3xl w-full max-w-5xl max-h-[92vh] overflow-y-auto anim-slideup">
        <button onClick={closeProduct} aria-label="Cerrar"
          className="absolute top-4 right-4 z-20 grid place-items-center w-10 h-10 rounded-full glass-chip hover:border-ember-400/60 hover:text-ember-300 transition-all cursor-pointer">
          <IcClose className="w-5 h-5" />
        </button>

        <div className="grid lg:grid-cols-2 gap-0">
          {/* ---- galería ---- */}
          <div className="p-6 sm:p-8 lg:border-r border-volt-400/10">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-night-900">
              <img key={current.id} src={p.image} alt={`${p.name} — ${current.label}`}
                className={`w-full h-full object-cover anim-popin ${current.crop} ${current.filter ?? ""}`} />
              <span className="absolute bottom-3 left-3 glass-chip rounded-full px-3 py-1.5 text-[11px] font-600 text-mist-100 flex items-center gap-1.5">
                <IcImage className="w-3.5 h-3.5 text-ember-400" />
                Foto {shot + 1}/5 · {current.label}
              </span>
              {p.aiGenerated && (
                <span className="absolute top-3 left-3 rounded-full glass-chip text-volt-300 text-[10px] font-600 px-3 py-1.5 flex items-center gap-1.5">
                  <IcSparkles className="w-3.5 h-3.5 text-ember-400" /> Fotos buscadas por IA en la web
                </span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2.5">
              {p.shots.map((s, i) => (
                <button key={s.id} onClick={() => setShot(i)} aria-label={s.label}
                  className={`relative aspect-square overflow-hidden rounded-xl transition-all cursor-pointer ${i === shot ? "ring-2 ring-ember-400 shadow-[0_0_18px_rgba(255,107,0,0.35)]" : "opacity-60 hover:opacity-100"}`}>
                  <img src={p.image} alt="" className={`w-full h-full object-cover ${s.crop}`} />
                  <span className="absolute inset-0 border border-volt-400/20 rounded-xl" />
                </button>
              ))}
            </div>
          </div>

          {/* ---- info ---- */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-600 uppercase tracking-widest">
              <span className="rounded-full bg-volt-500/25 border border-volt-400/40 text-volt-300 px-3 py-1">{p.brand}</span>
              <span className="rounded-full glass-chip text-mist-300 px-3 py-1">{cat?.name}</span>
              {p.aiGenerated && <span className="rounded-full bg-ember-500/15 border border-ember-400/40 text-ember-300 px-3 py-1 flex items-center gap-1"><IcSparkles className="w-3 h-3" /> Ficha IA</span>}
            </div>

            <h2 className="mt-4 font-display font-900 text-2xl sm:text-[1.7rem] leading-tight">{p.name}</h2>

            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="flex gap-0.5 text-ember-400">
                {[...Array(5)].map((_, i) => <IcStar key={i} className="w-4 h-4" filled={i < Math.round(p.rating)} />)}
              </span>
              <span className="font-700">{p.rating.toFixed(1)}</span>
              <span className="text-mist-500">· {p.reviews.toLocaleString("es-AR")} opiniones</span>
            </div>

            <div className="mt-5 flex items-end gap-3">
              <p className="font-display font-900 text-4xl text-ember-400">{fmtPrice(p.price)}</p>
              {off > 0 && (
                <div className="pb-1">
                  <p className="text-sm text-mist-500 line-through">{fmtPrice(p.oldPrice!)}</p>
                  <span className="rounded-full bg-ember-500 text-night-900 text-[10px] font-700 px-2 py-0.5">AHORRÁS {off}%</span>
                </div>
              )}
            </div>
            <p className="mt-2 text-xs text-mist-500">12 cuotas sin interés de <span className="text-volt-300 font-700">{fmtPrice(Math.round(p.price / 12))}</span> · envío gratis</p>

            <div className="mt-6 space-y-3">
              {p.description.map((d, i) => <p key={i} className="text-sm leading-relaxed text-mist-300">{d}</p>)}
            </div>

            {/* características */}
            <ul className="mt-5 grid sm:grid-cols-2 gap-x-4 gap-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[13px] text-mist-300">
                  <IcCheck className="w-4 h-4 mt-0.5 shrink-0 text-ember-400" /> {f}
                </li>
              ))}
            </ul>

            {/* ficha técnica */}
            <button onClick={() => setSpecsOpen(!specsOpen)}
              className="mt-6 w-full glass-chip rounded-xl px-4 py-3 flex items-center justify-between text-sm font-700 hover:border-volt-400/40 transition-colors cursor-pointer">
              <span className="flex items-center gap-2"><IcSparkles className="w-4 h-4 text-ember-400" /> Ficha técnica generada por IA</span>
              <span className={`transition-transform duration-300 ${specsOpen ? "rotate-180" : ""}`}>▾</span>
            </button>
            {specsOpen && (
              <div className="mt-2 rounded-xl overflow-hidden border border-volt-400/15 anim-slideup">
                {p.specs.map(([k, v], i) => (
                  <div key={k} className={`grid grid-cols-[1fr_1.3fr] gap-3 px-4 py-2.5 text-[13px] ${i % 2 ? "bg-night-800/40" : "bg-night-700/30"}`}>
                    <span className="text-mist-500">{k}</span>
                    <span className="font-600 text-mist-100 text-right sm:text-left">{v}</span>
                  </div>
                ))}
              </div>
            )}

            {/* compra */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="glass-chip rounded-full flex items-center">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Restar unidad" className="w-10 h-11 grid place-items-center hover:text-ember-300 transition-colors cursor-pointer"><IcMinus className="w-4 h-4" /></button>
                <span className="w-8 text-center font-700">{qty}</span>
                <button onClick={() => setQty(Math.min(p.stock || 1, qty + 1))} aria-label="Sumar unidad" className="w-10 h-11 grid place-items-center hover:text-ember-300 transition-colors cursor-pointer"><IcPlus className="w-4 h-4" /></button>
              </div>
              <button onClick={() => addToCart(p, qty)} disabled={p.stock === 0}
                className="btn-ember rounded-full px-6 py-3 inline-flex items-center gap-2 font-600 grow sm:grow-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none">
                <IcCart className="w-5 h-5" /> {p.stock === 0 ? "Sin stock" : "Agregar al carrito"}
              </button>

              {/* compartir */}
              <div className="relative">
                <button onClick={() => setShareOpen(!shareOpen)} aria-label="Compartir producto"
                  className="btn-volt rounded-full px-5 py-3 inline-flex items-center gap-2 font-600 cursor-pointer">
                  <IcShare className="w-5 h-5" /> Compartir
                </button>
                {shareOpen && (
                  <div className="absolute right-0 bottom-[calc(100%+10px)] z-30 glass-deep rounded-2xl p-3 w-64 anim-popin">
                    <p className="text-[11px] uppercase tracking-widest text-mist-500 px-2 pb-2">Compartir esta ficha</p>
                    <div className="space-y-1">
                      <button onClick={() => open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`)}
                        className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-600 hover:bg-[#25D366]/15 hover:text-[#6ee7a0] transition-colors cursor-pointer">
                        <IcWhatsApp className="w-5 h-5 text-[#25D366]" /> WhatsApp
                      </button>
                      <button onClick={() => open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`)}
                        className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-600 hover:bg-[#2AABEE]/15 hover:text-[#7cd3f7] transition-colors cursor-pointer">
                        <IcTelegram className="w-5 h-5 text-[#2AABEE]" /> Telegram
                      </button>
                      <button onClick={() => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${text} ${url}`)}`)}
                        className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-600 hover:bg-mist-100/10 transition-colors cursor-pointer">
                        <IcX className="w-5 h-5 text-mist-300" /> X (Twitter)
                      </button>
                      <button onClick={async () => {
                        try { await navigator.clipboard.writeText(`${text} ${url}`); } catch { /* noop */ }
                        toast("Enlace de la ficha copiado al portapapeles", "info");
                        setShareOpen(false);
                      }}
                        className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-600 hover:bg-ember-500/15 hover:text-ember-300 transition-colors cursor-pointer">
                        <IcLink className="w-5 h-5 text-ember-400" /> Copiar enlace
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className={`mt-4 text-xs font-600 ${p.stock === 0 ? "text-ember-400" : "text-volt-300"}`}>
              {p.stock === 0 ? "Agotado temporalmente — dejalo en el carrito y te avisamos" : `${p.stock} unidades disponibles · garantía oficial 24 meses`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
