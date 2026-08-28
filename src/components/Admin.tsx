import { useEffect, useMemo, useRef, useState } from "react";
import {
  BRANDS, CATEGORIES, Intel, Product, fmtPrice, generateIntel, shotsFor, slugify,
} from "../data";
import { useStore } from "../store";
import {
  IcArrow, IcBox, IcCheck, IcGear, IcGrid, IcImage, IcPlus, IcSparkles,
  IcTrash, IcUpload, IcEye, IcClose, CATEGORY_ICON, LogoMark,
} from "./Icons";

type Tab = "dash" | "upload" | "products" | "taxonomy" | "settings";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, reduced ? 20 : ms));

/* ================= PANEL ================= */
export function Admin() {
  const { setView } = useStore();
  const [tab, setTab] = useState<Tab>("upload");

  const tabs: { id: Tab; label: string; icon: (p: { className?: string }) => React.ReactElement }[] = [
    { id: "upload", label: "Cargar con IA", icon: IcSparkles },
    { id: "dash", label: "Dashboard", icon: IcGrid },
    { id: "products", label: "Productos", icon: IcBox },
    { id: "taxonomy", label: "Marcas y categorías", icon: IcImage },
    { id: "settings", label: "Ajustes", icon: IcGear },
  ];

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div className="absolute -top-40 right-0 w-[30rem] h-[30rem] rounded-full bg-volt-500/15 blur-[130px]" aria-hidden="true" />

      {/* topbar */}
      <header className="relative z-10 border-b border-volt-400/10 bg-night-900/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMark compact />
            <p className="text-[10px] text-mist-500 uppercase tracking-[0.25em] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-volt-300 animate-pulse" /> cPanel v2.4 · en línea
            </p>
          </div>
          <button onClick={() => setView("store")}
            className="btn-volt rounded-full px-5 py-2.5 text-sm font-600 inline-flex items-center gap-2 cursor-pointer">
            <IcArrow className="w-4 h-4 rotate-180" /> Volver a la tienda
          </button>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 grid lg:grid-cols-[15rem_1fr] gap-8 items-start">
        {/* sidebar */}
        <nav className="glass rounded-2xl p-3 lg:sticky lg:top-8 flex lg:flex-col gap-1.5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`shrink-0 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-600 transition-all cursor-pointer ${active ? "bg-ember-500 text-night-900 shadow-[0_0_28px_rgba(255,107,0,0.35)]" : "text-mist-300 hover:bg-volt-500/15 hover:text-mist-100"}`}>
                <Icon className="w-5 h-5" /> {t.label}
              </button>
            );
          })}
          <div className="hidden lg:block mt-4 rounded-xl glass-chip p-4 text-xs text-mist-500 leading-relaxed">
            <p className="font-700 text-mist-300 mb-1 flex items-center gap-1.5"><IcSparkles className="w-3.5 h-3.5 text-ember-400" /> Tip</p>
            Escribí solo marca y modelo: la IA reconoce el producto, escribe la ficha y trae las 5 fotos.
          </div>
        </nav>

        {/* contenido */}
        <div className="min-w-0">
          {tab === "upload" && <UploadAI />}
          {tab === "dash" && <Dashboard />}
          {tab === "products" && <ProductsTable />}
          {tab === "taxonomy" && <Taxonomy />}
          {tab === "settings" && <Settings />}
        </div>
      </div>
    </div>
  );
}

/* ================= CARGA CON IA ================= */
function UploadAI() {
  const { publishProduct, toast, setView, openProduct } = useStore();
  const [brandSel, setBrandSel] = useState(BRANDS[0].name);
  const [brandOther, setBrandOther] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("20");

  const [stage, setStage] = useState<"idle" | "running" | "done">("idle");
  const [lines, setLines] = useState<string[]>([]);
  const [descText, setDescText] = useState("");
  const [specsShown, setSpecsShown] = useState(0);
  const [imgsShown, setImgsShown] = useState(0);
  const [intel, setIntel] = useState<Intel | null>(null);
  const runId = useRef(0);

  const runAI = async () => {
    if (!model.trim()) { toast("Ingresá el nombre o modelo del producto", "info"); return; }
    const brand = brandSel === "__otra" ? (brandOther.trim() || "Genérica") : brandSel;
    const name = `${model.trim()}`;
    const it = generateIntel(name, brand);
    const myRun = ++runId.current;
    setIntel(it);
    setStage("running");
    setLines([]); setDescText(""); setSpecsShown(0); setImgsShown(0);

    const cat = CATEGORIES.find((c) => c.id === it.categoryId);
    const script = [
      `$ voltix-ai scan "${name}" --marca "${brand}"`,
      "✓ Conectado al motor VOLTIX AI v2.4 (latencia 180 ms)",
      `✓ Producto reconocido: ${it.family} · confianza ${it.confidence}%`,
      `✓ Categoría asignada automáticamente: ${cat?.name}`,
      `✓ Generando descripción comercial (${it.description.length} párrafos)…`,
      `✓ Extrayendo ${it.specs.length} especificaciones técnicas…`,
      "✓ Buscando imágenes del producto en la web (5 fuentes)…",
      "✓ 5/5 fotos descargadas en alta resolución (1024×1024)",
      "⚡ Ficha completa lista para revisión y publicación",
    ];

    for (let i = 0; i < script.length; i++) {
      await sleep(i === 0 ? 300 : 520);
      if (runId.current !== myRun) return;
      setLines((l) => [...l, script[i]]);
    }

    const full = it.description.join("\n\n");
    for (let i = 0; i <= full.length; i += 4) {
      await sleep(16);
      if (runId.current !== myRun) return;
      setDescText(full.slice(0, i));
    }
    for (let i = 1; i <= it.specs.length; i++) {
      await sleep(110);
      if (runId.current !== myRun) return;
      setSpecsShown(i);
    }
    for (let i = 1; i <= 5; i++) {
      await sleep(300);
      if (runId.current !== myRun) return;
      setImgsShown(i);
    }
    setStage("done");
    if (!price) setPrice(String(it.priceHint));
    toast("Ficha generada por IA: revisala y publicala", "ai");
  };

  useEffect(() => () => { runId.current++; }, []);

  const publish = () => {
    if (!intel) return;
    const brand = brandSel === "__otra" ? (brandOther.trim() || "Genérica") : brandSel;
    const name = model.trim();
    const p: Product = {
      id: `c${Date.now()}`,
      slug: slugify(`${name} ${brand}`) + "-" + Math.floor(Math.random() * 900 + 100),
      name, brand,
      categoryId: intel.categoryId,
      price: Math.max(1000, Number(price) || intel.priceHint),
      stock: Math.max(0, Number(stock) || 0),
      rating: Math.round((4.5 + Math.random() * 0.4) * 10) / 10,
      reviews: 12 + Math.floor(Math.random() * 260),
      image: intel.image,
      shots: shotsFor(Math.floor(Math.random() * 9000) + 100),
      description: intel.description,
      features: intel.features,
      specs: intel.specs,
      tags: [...intel.tags, "nuevo"],
      aiGenerated: true,
      isNew: true,
      publishedAt: Date.now(),
    };
    publishProduct(p);
    setStage("idle"); setModel(""); setPrice(""); setStock("20"); setIntel(null);
    toast(`${p.name} ya está visible en la tienda`, "ok");
  };

  const reset = () => { runId.current++; setStage("idle"); setLines([]); setDescText(""); setSpecsShown(0); setImgsShown(0); setIntel(null); };

  const previewShots = shotsFor(777);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">Carga asistida</p>
        <h1 className="mt-2 font-display font-900 text-2xl sm:text-3xl">
          Publicá un producto en <span className="text-ember-400">30 segundos</span>
        </h1>
        <p className="mt-2 text-sm text-mist-500 max-w-2xl">
          Ingresá marca y modelo. <span className="text-volt-300 font-600">VOLTIX AI</span> reconoce el producto,
          escribe la descripción con sus características, arma la ficha técnica y descarga 5 fotos de internet.
        </p>
      </div>

      {/* formulario */}
      <div className="glass rounded-2xl p-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="block">
            <span className="text-xs font-700 uppercase tracking-widest text-mist-500">Marca</span>
            <select value={brandSel} onChange={(e) => setBrandSel(e.target.value)} disabled={stage === "running"}
              className="mt-2 w-full glass-chip rounded-xl px-4 py-3 text-sm font-600 outline-none bg-night-800/90 cursor-pointer disabled:opacity-50">
              {BRANDS.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
              <option value="__otra">Otra marca…</option>
            </select>
          </label>
          {brandSel === "__otra" ? (
            <label className="block">
              <span className="text-xs font-700 uppercase tracking-widest text-mist-500">Nombre de la marca</span>
              <input value={brandOther} onChange={(e) => setBrandOther(e.target.value)} disabled={stage === "running"}
                placeholder="Ej: Kenwood"
                className="mt-2 w-full glass-chip rounded-xl px-4 py-3 text-sm outline-none bg-night-800/90 placeholder:text-mist-500 disabled:opacity-50" />
            </label>
          ) : (
            <label className="block">
              <span className="text-xs font-700 uppercase tracking-widest text-mist-500">Modelo / producto *</span>
              <input value={model} onChange={(e) => setModel(e.target.value)} disabled={stage === "running"}
                onKeyDown={(e) => { if (e.key === "Enter" && stage === "idle") runAI(); }}
                placeholder="Ej: Freidora de Aire TurboMax 6L"
                className="mt-2 w-full glass-chip rounded-xl px-4 py-3 text-sm outline-none bg-night-800/90 placeholder:text-mist-500 focus:border-ember-400/50 disabled:opacity-50" />
            </label>
          )}
          {brandSel === "__otra" && (
            <label className="block">
              <span className="text-xs font-700 uppercase tracking-widest text-mist-500">Modelo / producto *</span>
              <input value={model} onChange={(e) => setModel(e.target.value)} disabled={stage === "running"}
                placeholder="Ej: Freidora de Aire TurboMax 6L"
                className="mt-2 w-full glass-chip rounded-xl px-4 py-3 text-sm outline-none bg-night-800/90 placeholder:text-mist-500 focus:border-ember-400/50 disabled:opacity-50" />
            </label>
          )}
          <label className="block">
            <span className="text-xs font-700 uppercase tracking-widest text-mist-500">Precio (la IA sugiere)</span>
            <input value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d]/g, ""))} inputMode="numeric"
              placeholder={intel ? String(intel.priceHint) : "Se completa solo"}
              className="mt-2 w-full glass-chip rounded-xl px-4 py-3 text-sm outline-none bg-night-800/90 placeholder:text-mist-500 focus:border-ember-400/50" />
          </label>
          <label className="block">
            <span className="text-xs font-700 uppercase tracking-widest text-mist-500">Stock inicial</span>
            <input value={stock} onChange={(e) => setStock(e.target.value.replace(/[^\d]/g, ""))} inputMode="numeric"
              className="mt-2 w-full glass-chip rounded-xl px-4 py-3 text-sm outline-none bg-night-800/90 focus:border-ember-400/50" />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button onClick={runAI} disabled={stage === "running"}
            className="btn-ember anim-glowpulse rounded-full px-7 py-3.5 inline-flex items-center gap-2 font-700 cursor-pointer disabled:opacity-60">
            <IcSparkles className="w-5 h-5" />
            {stage === "running" ? "Generando ficha…" : stage === "done" ? "Regenerar con IA" : "Generar ficha con IA"}
          </button>
          {stage === "done" && (
            <>
              <button onClick={publish} className="btn-volt rounded-full px-7 py-3.5 inline-flex items-center gap-2 font-700 cursor-pointer">
                <IcCheck className="w-5 h-5" /> Publicar en la tienda
              </button>
              <button onClick={reset} className="rounded-full px-5 py-3.5 text-sm font-600 text-mist-500 hover:text-mist-100 inline-flex items-center gap-2 cursor-pointer">
                <IcClose className="w-4 h-4" /> Descartar
              </button>
            </>
          )}
        </div>
      </div>

      {stage === "idle" && (
        <div className="glass rounded-2xl p-8 text-center border-dashed">
          <span className="mx-auto grid place-items-center w-14 h-14 rounded-2xl bg-volt-500/20 text-volt-300"><IcUpload className="w-7 h-7" /></span>
          <p className="mt-4 font-display font-700">La consola de IA aparecerá acá</p>
          <p className="mt-1.5 text-sm text-mist-500 max-w-md mx-auto">
            Probá con «Cafetera Espresso Roma 20 Bar», «Robot Aspirador X20», «Pava eléctrica Mate 1.7L»…
            la IA reconoce la familia del producto automáticamente.
          </p>
        </div>
      )}

      {stage !== "idle" && intel && (
        <div className="grid xl:grid-cols-[1fr_1.1fr] gap-6 items-start">
          {/* consola */}
          <div className="space-y-6">
            <div className="glass rounded-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-volt-400/10 bg-night-900/60">
                <span className="w-2.5 h-2.5 rounded-full bg-ember-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-ember-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-volt-400" />
                <p className="ml-2 text-xs font-600 text-mist-500 uppercase tracking-widest">voltix-ai · consola de generación</p>
              </div>
              <div className="p-5 font-mono text-[12.5px] leading-relaxed min-h-48 max-h-72 overflow-y-auto">
                {lines.map((l, i) => (
                  <p key={i} className={`${l.startsWith("$") ? "text-mist-100" : l.startsWith("⚡") ? "text-ember-400 font-700" : "text-volt-300"} ${reduced ? "" : "anim-slideup"}`}>
                    {l}
                  </p>
                ))}
                {stage === "running" && <span className="inline-block w-2.5 h-4 bg-ember-400 anim-blink align-middle" />}
              </div>
            </div>

            {/* descripción */}
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-700 uppercase tracking-widest text-mist-500 flex items-center gap-2">
                <IcSparkles className="w-4 h-4 text-ember-400" /> Descripción comercial generada
                {intel && <span className="ml-auto rounded-full bg-volt-500/25 text-volt-300 px-2.5 py-0.5 text-[10px]">{intel.family} · {intel.confidence}% match</span>}
              </p>
              <div className="mt-3 text-sm leading-relaxed text-mist-300 whitespace-pre-line min-h-24">
                {descText || (stage === "running" ? <span className="shimmer block h-4 rounded w-3/4 my-2" /> : null)}
                {stage === "running" && descText && <span className="inline-block w-2 h-4 bg-ember-400 anim-blink align-middle ml-0.5" />}
              </div>

              <ul className="mt-4 grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
                {intel.features.slice(0, specsShown > 0 ? 6 : 0).map((f, i) => (
                  <li key={f} className={`flex items-start gap-2 text-[12.5px] text-mist-300 ${reduced ? "" : "anim-slideup"}`} style={{ animationDelay: `${i * 40}ms` }}>
                    <IcCheck className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ember-400" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* ficha técnica */}
            <div className="glass rounded-2xl overflow-hidden">
              <p className="px-6 py-4 text-xs font-700 uppercase tracking-widest text-mist-500 border-b border-volt-400/10">
                Ficha técnica · {specsShown}/{intel.specs.length} filas extraídas
              </p>
              <div>
                {intel.specs.slice(0, specsShown).map(([k, v], i) => (
                  <div key={k} className={`grid grid-cols-[1fr_1.4fr] gap-3 px-6 py-2.5 text-[13px] ${i % 2 ? "bg-night-800/40" : ""} ${reduced ? "" : "anim-slideup"}`}>
                    <span className="text-mist-500">{k}</span>
                    <span className="font-600">{v}</span>
                  </div>
                ))}
                {specsShown === 0 && stage === "running" && (
                  <div className="px-6 py-3 space-y-2">
                    <span className="shimmer block h-3.5 rounded w-full" />
                    <span className="shimmer block h-3.5 rounded w-5/6" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* imágenes buscadas en la web */}
          <div className="glass rounded-2xl p-6 xl:sticky xl:top-8">
            <p className="text-xs font-700 uppercase tracking-widest text-mist-500 flex items-center gap-2">
              <IcImage className="w-4 h-4 text-ember-400" /> Búsqueda de imágenes en la web · {imgsShown}/5 descargadas
            </p>

            <div className="relative mt-4 aspect-square overflow-hidden rounded-2xl bg-night-900">
              {imgsShown > 0 ? (
                <img key={imgsShown} src={intel.image} alt={intel.family}
                  className={`w-full h-full object-cover anim-popin ${previewShots[imgsShown - 1].crop}`} />
              ) : (
                <div className="w-full h-full shimmer" />
              )}
              {stage === "running" && (
                <span className="absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent via-volt-400/25 to-transparent anim-scanline" aria-hidden="true" />
              )}
              <span className="absolute bottom-3 left-3 glass-chip rounded-full px-3 py-1.5 text-[11px] font-600 flex items-center gap-1.5">
                <IcImage className="w-3.5 h-3.5 text-ember-400" />
                {imgsShown > 0 ? `Foto ${imgsShown}/5 · ${previewShots[imgsShown - 1].label}` : "Rastreando fuentes…"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2.5">
              {previewShots.map((s, i) => (
                <div key={s.id} className={`relative aspect-square overflow-hidden rounded-xl ${i < imgsShown ? "anim-popin" : ""}`}>
                  {i < imgsShown ? (
                    <img src={intel.image} alt={s.label} className={`w-full h-full object-cover ${s.crop}`} />
                  ) : (
                    <div className="w-full h-full shimmer rounded-xl" />
                  )}
                  <span className="absolute bottom-1 right-1 text-[9px] font-700 bg-night-900/85 rounded px-1.5 py-0.5 text-volt-300">{i + 1}</span>
                </div>
              ))}
            </div>

            {stage === "done" && (
              <div className="mt-5 rounded-xl bg-volt-500/12 border border-volt-400/25 p-4 anim-slideup">
                <p className="text-sm font-700 text-volt-300 flex items-center gap-2"><IcCheck className="w-4 h-4" /> Ficha completa lista</p>
                <p className="mt-1 text-xs text-mist-500 leading-relaxed">
                  Categoría <span className="text-mist-100 font-600">{CATEGORIES.find((c) => c.id === intel.categoryId)?.name}</span>,
                  descripción de {intel.description.length} párrafos, {intel.specs.length} especificaciones y 5 fotos.
                  Ajustá precio y stock arriba, y tocá <span className="text-ember-300 font-600">Publicar en la tienda</span>.
                </p>
                <button onClick={() => { publish(); setView("store"); }}
                  className="mt-3 btn-ember rounded-full px-5 py-2.5 text-sm font-700 inline-flex items-center gap-2 cursor-pointer">
                  Publicar y ver en tienda <IcArrow className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= DASHBOARD ================= */
function Dashboard() {
  const { products, customProducts, apiStatus, apiInfo } = useStore();

  const stats = useMemo(() => {
    const stockValue = products.reduce((a, p) => a + p.price * p.stock, 0);
    const units = products.reduce((a, p) => a + p.stock, 0);
    return { stockValue, units, avg: Math.round(products.reduce((a, p) => a + p.rating, 0) / products.length * 10) / 10 };
  }, [products]);

  const byCat = CATEGORIES.map((c) => ({
    c, n: products.filter((p) => p.categoryId === c.id).length,
  }));
  const maxCat = Math.max(1, ...byCat.map((x) => x.n));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">Dashboard</p>
          <h1 className="mt-2 font-display font-900 text-2xl sm:text-3xl">Estado de la tienda</h1>
        </div>
        <div className={`glass-chip rounded-full pl-3 pr-4 py-2.5 flex items-center gap-2.5 text-xs font-600 ${apiStatus === "online" ? "text-volt-300" : apiStatus === "offline" ? "text-ember-300" : "text-mist-300"}`}>
          <span className={`relative flex w-2.5 h-2.5`}>
            {apiStatus !== "offline" && <span className={`absolute inline-flex w-full h-full rounded-full opacity-60 animate-ping ${apiStatus === "online" ? "bg-volt-300" : "bg-mist-500"}`} />}
            <span className={`relative inline-flex w-2.5 h-2.5 rounded-full ${apiStatus === "online" ? "bg-volt-300" : apiStatus === "offline" ? "bg-ember-400" : "bg-mist-500 animate-pulse"}`} />
          </span>
          {apiStatus === "online" && <>MySQL en línea · {apiInfo?.db} · {apiInfo?.productos} fichas en la base</>}
          {apiStatus === "offline" && <>Modo local — API sin conexión (ver Ajustes)</>}
          {apiStatus === "checking" && <>Conectando con la base…</>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { l: "Productos publicados", v: String(products.length), s: `${customProducts.length} creados con IA`, c: "text-ember-400" },
          { l: "Unidades en stock", v: stats.units.toLocaleString("es-AR"), s: "todas las marcas", c: "text-volt-300" },
          { l: "Valor de inventario", v: fmtPrice(stats.stockValue), s: "a precio de venta", c: "text-ember-400" },
          { l: "Rating promedio", v: stats.avg.toFixed(1), s: "sobre reseñas verificadas", c: "text-volt-300" },
        ].map((k, i) => (
          <div key={k.l} className="glass rounded-2xl p-5 hover:border-volt-400/40 transition-colors">
            <p className="text-[11px] uppercase tracking-widest text-mist-500">{k.l}</p>
            <p className={`mt-2 font-display font-900 text-2xl ${k.c}`}>{k.v}</p>
            <p className="mt-1 text-xs text-mist-500">{k.s}</p>
            <div className="mt-3 h-1 rounded-full bg-night-700 overflow-hidden">
              <div className={`h-full rounded-full ${i % 2 ? "bg-volt-400" : "bg-ember-400"}`} style={{ width: `${35 + ((i * 21) % 60)}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6">
          <p className="text-xs font-700 uppercase tracking-widest text-mist-500">Productos por categoría</p>
          <div className="mt-4 space-y-3">
            {byCat.map(({ c, n }) => {
              const Icon = CATEGORY_ICON[c.id];
              return (
                <div key={c.id} className="flex items-center gap-3">
                  <span className="grid place-items-center w-9 h-9 rounded-lg bg-volt-500/15 text-volt-300 shrink-0">{Icon && <Icon className="w-4.5 h-4.5" />}</span>
                  <div className="grow min-w-0">
                    <div className="flex justify-between text-xs mb-1"><span className="font-600">{c.name}</span><span className="text-mist-500">{n}</span></div>
                    <div className="h-1.5 rounded-full bg-night-700 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-volt-500 to-ember-400" style={{ width: `${(n / maxCat) * 100}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <p className="text-xs font-700 uppercase tracking-widest text-mist-500">Últimos productos</p>
          <ul className="mt-4 space-y-3">
            {[...products].sort((a, b) => b.publishedAt - a.publishedAt).slice(0, 5).map((p) => (
              <li key={p.id} className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg overflow-hidden shrink-0"><img src={p.image} alt="" className="w-full h-full object-cover" /></span>
                <div className="min-w-0 grow">
                  <p className="text-sm font-600 truncate">{p.name}</p>
                  <p className="text-[11px] text-mist-500">{p.brand} · {fmtPrice(p.price)}</p>
                </div>
                {p.aiGenerated && <span className="shrink-0 rounded-full bg-ember-500/15 border border-ember-400/30 text-ember-300 text-[10px] font-700 px-2 py-0.5">IA</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ================= PRODUCTOS ================= */
function ProductsTable() {
  const { products, customProducts, deleteProduct, toggleStock, setView, openProduct, toast } = useStore();
  const customIds = new Set(customProducts.map((p) => p.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">Inventario</p>
          <h1 className="mt-2 font-display font-900 text-2xl sm:text-3xl">Productos ({products.length})</h1>
        </div>
        <p className="text-xs text-mist-500">Los productos del catálogo base son de solo lectura; los creados con IA se pueden gestionar.</p>
      </div>

      <div className="glass rounded-2xl overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[42rem]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-widest text-mist-500 border-b border-volt-400/10">
              <th className="px-5 py-4 font-600">Producto</th>
              <th className="px-5 py-4 font-600">Categoría</th>
              <th className="px-5 py-4 font-600">Precio</th>
              <th className="px-5 py-4 font-600">Stock</th>
              <th className="px-5 py-4 font-600 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const editable = customIds.has(p.id) || p.remoteId != null;
              return (
                <tr key={p.id} className="border-b border-volt-400/5 hover:bg-volt-500/8 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-lg overflow-hidden shrink-0"><img src={p.image} alt="" className="w-full h-full object-cover" /></span>
                      <div className="min-w-0">
                        <p className="font-600 truncate max-w-56">{p.name}</p>
                        <p className="text-[11px] text-mist-500">
                          {p.brand}
                          {p.aiGenerated && <span className="ml-2 text-ember-300">· ficha IA</span>}
                          {p.synced && <span className="ml-2 text-volt-300">· en MySQL</span>}
                          {!editable && !p.synced && <span className="ml-2">· catálogo base</span>}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-mist-300">{CATEGORIES.find((c) => c.id === p.categoryId)?.name}</td>
                  <td className="px-5 py-3.5 font-display font-700 text-ember-400 whitespace-nowrap">{fmtPrice(p.price)}</td>
                  <td className="px-5 py-3.5">
                    {editable ? (
                      <button onClick={() => { toggleStock(p.id); toast(p.stock > 0 ? `${p.name}: stock pausado` : `${p.name}: stock repuesto (25 u.)`, "info"); }}
                        className={`rounded-full px-3 py-1 text-xs font-700 cursor-pointer ${p.stock > 0 ? "bg-volt-500/25 text-volt-300" : "bg-ember-500/20 text-ember-300"}`}>
                        {p.stock > 0 ? `${p.stock} u.` : "Agotado"}
                      </button>
                    ) : (
                      <span className={`text-xs font-700 ${p.stock > 0 ? "text-volt-300" : "text-ember-300"}`}>{p.stock > 0 ? `${p.stock} u.` : "Agotado"}</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => { setView("store"); window.setTimeout(() => openProduct(p), 80); }} aria-label="Ver en tienda"
                        className="grid place-items-center w-9 h-9 rounded-full btn-volt cursor-pointer"><IcEye className="w-4 h-4" /></button>
                      {editable && (
                        <button onClick={() => { deleteProduct(p.id); toast(`${p.name} eliminado del catálogo`, "info"); }} aria-label="Eliminar"
                          className="grid place-items-center w-9 h-9 rounded-full glass-chip text-mist-500 hover:text-ember-400 hover:border-ember-400/50 transition-all cursor-pointer">
                          <IcTrash className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= TAXONOMÍA ================= */
function Taxonomy() {
  const { products } = useStore();
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">Organización</p>
        <h1 className="mt-2 font-display font-900 text-2xl sm:text-3xl">Marcas y categorías</h1>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {CATEGORIES.map((c) => {
          const Icon = CATEGORY_ICON[c.id];
          const n = products.filter((p) => p.categoryId === c.id).length;
          return (
            <div key={c.id} className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-ember-400/40 hover:-translate-y-0.5 transition-all">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-volt-500/40 to-volt-500/10 text-volt-300 border border-volt-400/25">
                {Icon && <Icon className="w-6 h-6" />}
              </span>
              <div>
                <p className="font-display font-700">{c.name}</p>
                <p className="text-xs text-mist-500 mt-0.5">{c.blurb}</p>
                <p className="text-[11px] font-700 text-ember-300 mt-1">{n} productos</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass rounded-2xl p-6">
        <p className="text-xs font-700 uppercase tracking-widest text-mist-500">Marcas oficiales ({BRANDS.length})</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {BRANDS.map((b) => {
            const n = products.filter((p) => p.brand === b.name).length;
            return (
              <span key={b.id} className="glass-chip rounded-full px-4 py-2 text-sm font-600 inline-flex items-center gap-2 hover:border-ember-400/40 transition-colors">
                <IcPlus className="w-3.5 h-3.5 text-ember-400" />
                {b.name}
                <span className="text-[10px] uppercase tracking-wider text-mist-500">· {b.country}</span>
                {n > 0 && <span className="rounded-full bg-volt-500/30 text-volt-300 text-[10px] font-700 px-2 py-0.5">{n}</span>}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ================= AJUSTES ================= */
function Settings() {
  const { toast, logo, setLogo, apiStatus, apiInfo } = useStore();
  const [opts, setOpts] = useState({
    autoDesc: true, autoPhotos: true, autoPublish: false, compress: true,
  });
  const [apiKey, setApiKey] = useState("vx_live_9f3k········");
  const [showKey, setShowKey] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [logoErr, setLogoErr] = useState("");

  const labels: Record<keyof typeof opts, [string, string]> = {
    autoDesc: ["Descripción automática con IA", "Genera el texto comercial apenas se reconoce el producto"],
    autoPhotos: ["Búsqueda de 5 fotos en la web", "Descarga imágenes en alta resolución por modelo"],
    autoPublish: ["Publicación automática", "Publica la ficha sin revisión manual (no recomendado)"],
    compress: ["Comprimir imágenes", "Optimiza peso manteniendo calidad 1024px"],
  };

  const onLogoFile = (f: File | undefined | null) => {
    setLogoErr("");
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setLogoErr("Ese archivo no es una imagen. Usá PNG, SVG, JPG o WebP.");
      return;
    }
    if (f.size > 1.5 * 1024 * 1024) {
      setLogoErr("Supera 1,5 MB. Exportalo más liviano o usá SVG (recomendado).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setLogo(String(reader.result));
      toast("Logotipo guardado: ya se ve en la tienda y en el panel", "ai");
    };
    reader.readAsDataURL(f);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">Configuración</p>
        <h1 className="mt-2 font-display font-900 text-2xl sm:text-3xl">Ajustes del panel</h1>
      </div>

      {/* ---------- logotipo ---------- */}
      <div className="glass rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-display font-700 text-lg flex items-center gap-2.5">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-ember-500/15 text-ember-300"><IcImage className="w-5 h-5" /></span>
              Logotipo de la tienda
            </p>
            <p className="mt-1.5 text-sm text-mist-500 max-w-md">
              Reemplaza el isotipo VOLTIX en el encabezado, el pie de página y este panel. PNG o SVG con fondo transparente rinde mejor.
            </p>
          </div>
          {logo && (
            <button onClick={() => { setLogo(null); toast("Logo restaurado al isotipo VOLTIX", "info"); }}
              className="btn-volt rounded-full px-4 py-2 text-xs font-600 inline-flex items-center gap-1.5 cursor-pointer">
              <IcTrash className="w-3.5 h-3.5" /> Quitar y usar el original
            </button>
          )}
        </div>

        {!logo ? (
          <>
            <input ref={fileRef} type="file" accept="image/*" className="hidden"
              onChange={(e) => { onLogoFile(e.target.files?.[0]); e.target.value = ""; }} />
            <button
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); onLogoFile(e.dataTransfer.files?.[0]); }}
              className={`mt-5 w-full rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all cursor-pointer ${drag ? "border-ember-400 bg-ember-500/10 shadow-[0_0_40px_rgba(255,107,0,0.2)]" : "border-volt-400/25 bg-night-800/40 hover:border-volt-400/50 hover:bg-night-700/40"}`}
              aria-label="Subir logotipo">
              <span className={`mx-auto grid place-items-center w-14 h-14 rounded-2xl glass-chip transition-transform ${drag ? "text-ember-300 scale-110" : "text-volt-300"}`}>
                <IcUpload className="w-7 h-7" />
              </span>
              <p className="mt-4 font-700">{drag ? "Soltalo acá ⚡" : "Arrastrá tu logo acá"}</p>
              <p className="mt-1 text-sm text-mist-500">o hacé clic para elegirlo desde tu equipo</p>
              <p className="mt-3 text-[11px] uppercase tracking-widest text-mist-500">PNG · SVG · JPG · WebP — máx. 1,5 MB</p>
            </button>
            {logoErr && <p className="mt-3 text-sm text-ember-300 font-600 anim-popin">⚠ {logoErr}</p>}
          </>
        ) : (
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-night-950/80 border border-volt-400/15 p-6 flex flex-col items-center justify-center min-h-36">
              <img src={logo} alt="Logo actual" className="h-14 w-auto object-contain anim-popin" />
              <p className="mt-3 text-[11px] uppercase tracking-widest text-mist-500">Sobre fondo oscuro</p>
            </div>
            <div className="rounded-2xl bg-mist-100 p-6 flex flex-col items-center justify-center min-h-36">
              <img src={logo} alt="Logo actual" className="h-14 w-auto object-contain anim-popin" />
              <p className="mt-3 text-[11px] uppercase tracking-widest text-night-600">Sobre fondo claro</p>
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
              <button onClick={() => fileRef.current?.click()}
                className="btn-ember rounded-full px-5 py-2.5 text-sm font-600 inline-flex items-center gap-2 cursor-pointer">
                <IcUpload className="w-4 h-4" /> Reemplazar logo
              </button>
              <p className="text-xs text-mist-500">Se guarda en este navegador y se aplica al instante.</p>
              <input ref={fileRef} type="file" accept="image/*" className="hidden"
                onChange={(e) => { onLogoFile(e.target.files?.[0]); e.target.value = ""; }} />
            </div>
          </div>
        )}
      </div>

      {/* ---------- conexión MySQL ---------- */}
      <div className="glass rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display font-700 text-lg flex items-center gap-2.5">
            <span className={`grid place-items-center w-9 h-9 rounded-xl ${apiStatus === "offline" ? "bg-ember-500/15 text-ember-300" : "bg-volt-500/25 text-volt-300"}`}><IcGrid className="w-5 h-5" /></span>
            Conexión MySQL · ryr.page.gd
          </p>
          <span className={`rounded-full px-3.5 py-1.5 text-[11px] font-700 uppercase tracking-widest ${apiStatus === "online" ? "bg-volt-500/25 text-volt-300 border border-volt-400/40" : apiStatus === "offline" ? "bg-ember-500/15 text-ember-300 border border-ember-400/40" : "glass-chip text-mist-300"}`}>
            {apiStatus === "online" ? "● En línea" : apiStatus === "offline" ? "● Sin conexión" : "● Probando…"}
          </span>
        </div>

        {apiStatus === "online" && apiInfo && (
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 anim-slideup">
            {[
              ["Servidor", apiInfo.host || "sql210.infinityfree.com"],
              ["Base de datos", apiInfo.db || "—"],
              ["Motor", (apiInfo.motor ?? "MySQL").split(",")[0]],
              ["Fichas en la base", String(apiInfo.productos)],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-night-800/50 border border-volt-400/12 px-4 py-3">
                <p className="text-[10px] uppercase tracking-widest text-mist-500">{k}</p>
                <p className="mt-1 text-sm font-600 text-mist-100 truncate" title={v}>{v}</p>
              </div>
            ))}
          </div>
        )}

        {apiStatus === "checking" && (
          <div className="mt-4 space-y-2.5">
            {[80, 62, 70].map((w, i) => <div key={i} className="shimmer h-9 rounded-xl" style={{ width: `${w}%` }} />)}
          </div>
        )}

        {apiStatus === "offline" && (
          <div className="mt-4 rounded-xl bg-night-800/50 border border-ember-400/25 px-5 py-4">
            <p className="text-sm font-600 text-ember-300">La tienda funciona en modo local: los cambios se guardan solo en este navegador.</p>
            <ol className="mt-3 space-y-1.5 text-[13px] text-mist-300 list-decimal list-inside">
              <li>En InfinityFree, creá la base <span className="font-mono text-volt-300">if0_41189018_voltix</span> e importá <span className="font-mono text-volt-300">database.sql</span> desde phpMyAdmin.</li>
              <li>Subí por FTP el contenido de <span className="font-mono text-volt-300">dist/</span> (incluye la carpeta <span className="font-mono text-volt-300">api/</span>) a <span className="font-mono text-volt-300">htdocs/</span>.</li>
              <li>Verificá <span className="font-mono text-volt-300">ryr.page.gd/api/ping.php</span> → debe responder <span className="font-mono text-volt-300">"ok": true</span>.</li>
            </ol>
            <p className="mt-3 text-[11px] text-mist-500">Credenciales configuradas en <span className="font-mono">api/config.php</span> (solo servidor). Guía completa en DEPLOY.md.</p>
          </div>
        )}
      </div>

      <div className="glass rounded-2xl divide-y divide-volt-400/10">
        {(Object.keys(opts) as (keyof typeof opts)[]).map((k) => (
          <div key={k} className="flex items-center justify-between gap-4 px-6 py-5">
            <div>
              <p className="font-600 text-sm">{labels[k][0]}</p>
              <p className="text-xs text-mist-500 mt-0.5">{labels[k][1]}</p>
            </div>
            <button role="switch" aria-checked={opts[k]}
              onClick={() => { setOpts((o) => ({ ...o, [k]: !o[k] })); toast(`${labels[k][0]}: ${!opts[k] ? "activado" : "desactivado"}`, "info"); }}
              className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer ${opts[k] ? "bg-ember-500" : "bg-night-600"}`}>
              <span className={`absolute top-1 w-5 h-5 rounded-full bg-mist-100 transition-all ${opts[k] ? "left-6" : "left-1"}`} />
            </button>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6">
        <p className="text-xs font-700 uppercase tracking-widest text-mist-500">Clave de la API de IA</p>
        <div className="mt-3 flex gap-2">
          <input value={showKey ? "vx_live_9f3ka72mzq81" : apiKey} readOnly
            className="grow glass-chip rounded-xl px-4 py-3 text-sm font-mono outline-none bg-night-800/90" />
          <button onClick={() => setShowKey(!showKey)} className="btn-volt rounded-xl px-4 py-3 text-sm font-600 cursor-pointer">
            {showKey ? "Ocultar" : "Mostrar"}
          </button>
        </div>
        <p className="mt-2 text-[11px] text-mist-500">Motor VOLTIX AI v2.4 · consumo del mes: 312 fichas generadas</p>
      </div>
    </div>
  );
}
