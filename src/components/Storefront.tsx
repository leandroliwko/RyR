import { useMemo, useState } from "react";
import {
  BRANDS, CATEGORIES, PHRASES, REVIEWS, TICKER,
  Product, fmtPrice,
} from "../data";
import { useStore } from "../store";
import { Rv, useCycler } from "../hooks";
import {
  Bolt, IcArrow, IcCart, IcGrid, IcSearch, IcSparkles, IcStar, IcChevron, IcImage,
  CATEGORY_ICON,
} from "./Icons";

/* ================= HEADER ================= */
export function Header() {
  const { cartCount, setCartOpen, setView, toast } = useStore();
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 mt-3">
        <div className="glass-deep rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 group" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            <span className="relative grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 text-night-900 shadow-[0_0_24px_rgba(255,107,0,0.45)] group-hover:shadow-[0_0_36px_rgba(255,107,0,0.7)] transition-shadow">
              <Bolt className="w-6 h-6" />
            </span>
            <span className="font-display font-700 text-lg tracking-tight leading-none">
              VOLT<span className="text-ember-400">IX</span>
              <span className="block text-[10px] font-body font-500 tracking-[0.28em] text-mist-500 uppercase">Electrodomésticos</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1 text-sm font-500">
            {[["#catalogo", "Catálogo"], ["#pequenos", "Pequeños electro"], ["#resenas", "Reseñas"]].map(([href, label]) => (
              <a key={href} href={href}
                className="px-4 py-2 rounded-full text-mist-300 hover:text-mist-100 hover:bg-volt-500/15 hover:border border-transparent hover:border-volt-400/30 transition-all">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setView("admin")}
              className="hidden sm:flex items-center gap-2 btn-volt rounded-full px-4 py-2 text-sm font-600">
              <IcGrid className="w-4 h-4" /> cPanel
            </button>
            <button onClick={() => setCartOpen(true)} aria-label="Abrir carrito"
              className="relative grid place-items-center w-11 h-11 rounded-full glass-chip text-mist-100 hover:border-ember-400/60 hover:text-ember-300 hover:shadow-[0_0_22px_rgba(255,107,0,0.3)] transition-all">
              <IcCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 grid place-items-center rounded-full bg-ember-500 text-night-900 text-[11px] font-700 anim-popin">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => { setView("admin"); toast("Panel de carga abierto: creá fichas con IA", "ai"); }}
              className="sm:hidden grid place-items-center w-11 h-11 rounded-full btn-ember">
              <IcSparkles className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ================= HERO ================= */
function Hero() {
  const { products, openProduct, setView } = useStore();
  const idx = useCycler(PHRASES.length);
  const hero = products.find((p) => p.slug === "freidora-aire-airchef-pro") ?? products[0];
  const mini1 = products.find((p) => p.slug === "robot-aspirador-s10-plus");
  const mini2 = products.find((p) => p.slug === "cafetera-espresso-barista-one");

  return (
    <section id="top" className="relative pt-32 pb-16 sm:pt-36 overflow-hidden">
      {/* ambiente */}
      <div className="absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="absolute -top-32 -left-32 w-[34rem] h-[34rem] rounded-full bg-volt-500/20 blur-[130px]" aria-hidden="true" />
      <div className="absolute top-10 -right-40 w-[30rem] h-[30rem] rounded-full bg-ember-500/15 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        {/* texto */}
        <div>
          <Rv>
            <span className="inline-flex items-center gap-2 glass-chip rounded-full px-4 py-1.5 text-xs font-600 tracking-wider text-volt-300 uppercase">
              <IcSparkles className="w-4 h-4 text-ember-400" />
              Fichas de producto generadas con IA
            </span>
          </Rv>

          <Rv delay={90}>
            <h1 className="mt-6 font-display font-900 leading-[1.04] text-3xl sm:text-4xl xl:text-[3rem]">
              <span className="block text-mist-100">El futuro de</span>
              <span className="block text-mist-100">tu hogar,</span>
              <span className="relative block h-[1.2em] overflow-hidden text-ember-400" style={{ perspective: "600px" }}>
                <span key={idx} className="anim-wordflip absolute inset-0">
                  hoy en tus manos
                </span>
              </span>
            </h1>
          </Rv>

          <Rv delay={180}>
            <p className="mt-6 max-w-lg text-mist-300 text-lg leading-relaxed">
              Tecnología que simplifica tu rutina diaria. Cada equipo llega con una
              <span className="text-mist-100 font-600"> ficha inteligente </span>
              armada por IA: especificaciones reales, 5 fotos y lista para compartir.
            </p>
          </Rv>

          <Rv delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#catalogo" className="btn-ember anim-glowpulse rounded-full px-7 py-3.5 inline-flex items-center gap-2 font-600">
                Explorar catálogo <IcArrow className="w-5 h-5" />
              </a>
              <button onClick={() => setView("admin")}
                className="btn-volt rounded-full px-7 py-3.5 inline-flex items-center gap-2 font-600">
                <IcSparkles className="w-5 h-5 text-ember-400" /> Cargar producto con IA
              </button>
            </div>
          </Rv>

          <Rv delay={340}>
            <dl className="mt-10 grid grid-cols-3 max-w-md gap-4">
              {[
                ["+120", "modelos publicados"],
                ["8", "marcas oficiales"],
                ["24/48h", "entrega express"],
              ].map(([n, l]) => (
                <div key={l} className="glass-chip rounded-xl px-4 py-3">
                  <dt className="font-display font-700 text-xl text-volt-300">{n}</dt>
                  <dd className="text-[11px] uppercase tracking-widest text-mist-500 mt-1">{l}</dd>
                </div>
              ))}
            </dl>
          </Rv>
        </div>

        {/* vitrina */}
        <Rv delay={150} className="relative">
          <div className="relative mx-auto max-w-md">
            <div className="absolute inset-0 -m-8 rounded-full border border-dashed border-volt-400/25 anim-orbspin" aria-hidden="true">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-ember-400 shadow-[0_0_18px_rgba(255,154,61,0.9)]" />
              <span className="absolute bottom-6 right-2 w-2 h-2 rounded-full bg-volt-400 shadow-[0_0_14px_rgba(56,189,248,0.9)]" />
            </div>

            <button onClick={() => openProduct(hero)}
              className="relative block w-full glass-deep rounded-[2rem] p-6 text-left group cursor-pointer hover:border-ember-400/40 transition-colors duration-300">
              <div className="absolute top-5 left-5 z-10 flex gap-2">
                <span className="rounded-full bg-ember-500 text-night-900 text-[11px] font-700 px-3 py-1 uppercase tracking-wide">Más vendido</span>
                <span className="rounded-full glass-chip text-volt-300 text-[11px] font-600 px-3 py-1 flex items-center gap-1"><IcSparkles className="w-3 h-3" /> Ficha IA</span>
              </div>
              <div className="aspect-square overflow-hidden rounded-3xl">
                <img src={hero.image} alt={hero.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="eager" />
              </div>
              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-mist-500 uppercase tracking-widest">{hero.brand}</p>
                  <p className="font-display font-700 text-lg leading-tight mt-1">{hero.name}</p>
                </div>
                <p className="font-display font-700 text-ember-400 whitespace-nowrap">{fmtPrice(hero.price)}</p>
              </div>
            </button>

            {/* chips flotantes */}
            <div className="absolute -left-6 sm:-left-14 top-16 glass-chip rounded-xl px-4 py-2.5 anim-floaty hidden sm:block">
              <p className="font-display font-700 text-ember-400 text-lg leading-none">−90%</p>
              <p className="text-[11px] text-mist-300 mt-1">grasa en frituras</p>
            </div>
            <div className="absolute -right-4 sm:-right-10 bottom-28 glass-chip rounded-xl px-4 py-2.5 anim-floaty hidden sm:block" style={{ animationDelay: "1.2s" }}>
              <p className="font-display font-700 text-volt-300 text-lg leading-none">5.5 L</p>
              <p className="text-[11px] text-mist-300 mt-1">para 6 porciones</p>
            </div>

            {/* mini tarjetas */}
            {mini1 && (
              <button onClick={() => openProduct(mini1)}
                className="absolute -bottom-8 -left-2 sm:-left-10 w-44 glass-deep rounded-2xl p-3 flex items-center gap-3 text-left hover:border-volt-400/50 hover:-translate-y-1 transition-all duration-300 group">
                <span className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <img src={mini1.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </span>
                <span>
                  <span className="block text-[10px] text-mist-500 uppercase tracking-wider">{mini1.brand}</span>
                  <span className="block text-xs font-600 leading-tight">Robot S10+ · 4000 Pa</span>
                  <span className="block text-xs font-700 text-ember-400 mt-0.5">{fmtPrice(mini1.price)}</span>
                </span>
              </button>
            )}
            {mini2 && (
              <button onClick={() => openProduct(mini2)}
                className="absolute -top-6 -right-2 sm:-right-8 w-44 glass-deep rounded-2xl p-3 flex items-center gap-3 text-left hover:border-ember-400/50 hover:-translate-y-1 transition-all duration-300 group anim-floaty" style={{ animationDelay: "0.6s" }}>
                <span className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <img src={mini2.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </span>
                <span>
                  <span className="block text-[10px] text-mist-500 uppercase tracking-wider">{mini2.brand}</span>
                  <span className="block text-xs font-600 leading-tight">Barista One 20 bar</span>
                  <span className="block text-xs font-700 text-ember-400 mt-0.5">{fmtPrice(mini2.price)}</span>
                </span>
              </button>
            )}
          </div>
        </Rv>
      </div>
    </section>
  );
}

/* ================= TICKER ================= */
export function Ticker() {
  const row = [...TICKER, ...TICKER];
  return (
    <div className="relative border-y border-volt-400/15 bg-night-800/60 backdrop-blur-md overflow-hidden marquee-hover">
      <div className="marquee-track" style={{ ["--speed" as string]: "28s" }}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-6 px-6 py-3 text-[13px] font-600 tracking-[0.22em] whitespace-nowrap">
            <Bolt className="w-3.5 h-3.5 text-ember-400" />
            <span className={i % 2 ? "text-volt-300" : "text-mist-300"}>{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ================= CARD ================= */
function ProductCard({ p, i }: { p: Product; i: number }) {
  const { openProduct, addToCart } = useStore();
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <Rv delay={(i % 4) * 70}>
      <article className="group relative glass rounded-2xl overflow-hidden h-full flex flex-col hover:border-ember-400/45 hover:shadow-[0_18px_50px_rgba(2,6,16,0.6),0_0_40px_rgba(255,107,0,0.12)] hover:-translate-y-1.5 transition-all duration-300">
        <button onClick={() => openProduct(p)} className="relative block aspect-[4/3] overflow-hidden text-left cursor-pointer">
          <img src={p.image} alt={p.name} loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${p.shots[0]?.crop ?? ""}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-night-900/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
            {p.isNew && <span className="rounded-full bg-volt-400 text-night-900 text-[10px] font-700 px-2.5 py-1 uppercase tracking-wider">Nuevo</span>}
            {off > 0 && <span className="rounded-full bg-ember-500 text-night-900 text-[10px] font-700 px-2.5 py-1">−{off}%</span>}
          </div>
          {p.aiGenerated && (
            <span className="absolute top-3 right-3 rounded-full glass-chip text-volt-300 text-[10px] font-600 px-2.5 py-1 flex items-center gap-1">
              <IcSparkles className="w-3 h-3 text-ember-400" /> IA
            </span>
          )}
          <span className="absolute bottom-3 right-3 glass-chip rounded-full px-2.5 py-1 text-[10px] font-600 text-mist-300 flex items-center gap-1.5">
            <IcImage className="w-3 h-3" /> 5 fotos
          </span>
        </button>

        <div className="p-5 flex flex-col grow">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-mist-500">
            <span>{p.brand}</span>
            <span className="flex items-center gap-1 text-ember-300 normal-case tracking-normal font-600">
              <IcStar className="w-3.5 h-3.5" /> {p.rating.toFixed(1)}
              <span className="text-mist-500">({p.reviews.toLocaleString("es-AR")})</span>
            </span>
          </div>
          <h3 className="mt-2 font-display font-700 text-[15px] leading-snug grow">
            <button onClick={() => openProduct(p)} className="text-left hover:text-ember-300 transition-colors cursor-pointer">{p.name}</button>
          </h3>

          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              {p.oldPrice && <p className="text-xs text-mist-500 line-through">{fmtPrice(p.oldPrice)}</p>}
              <p className="font-display font-700 text-xl text-ember-400">{fmtPrice(p.price)}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => openProduct(p)} aria-label={`Ver ficha de ${p.name}`}
                className="grid place-items-center w-10 h-10 rounded-full btn-volt cursor-pointer"><IcChevron className="w-5 h-5 -rotate-90" /></button>
              <button onClick={() => addToCart(p)} aria-label={`Agregar ${p.name} al carrito`} disabled={p.stock === 0}
                className="grid place-items-center w-10 h-10 rounded-full btn-ember cursor-pointer disabled:opacity-40 disabled:pointer-events-none"><IcCart className="w-5 h-5" /></button>
            </div>
          </div>

          <p className={`mt-3 text-[11px] font-600 ${p.stock === 0 ? "text-ember-400" : p.stock < 15 ? "text-ember-300" : "text-volt-300"}`}>
            {p.stock === 0 ? "Sin stock · avisame cuando llegue" : p.stock < 15 ? `¡Últimas ${p.stock} unidades!` : "Stock disponible · envío 24/48h"}
          </p>
        </div>
      </article>
    </Rv>
  );
}

/* ================= CATÁLOGO ================= */
function Catalog() {
  const { products } = useStore();
  const [cat, setCat] = useState("all");
  const [brand, setBrand] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = [...products];
    if (cat !== "all") list = list.filter((p) => p.categoryId === cat);
    if (brand !== "all") list = list.filter((p) => p.brand === brand);
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      list = list.filter((p) => (p.name + " " + p.brand + " " + p.tags.join(" ")).toLowerCase().includes(s));
    }
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "new": list.sort((a, b) => b.publishedAt - a.publishedAt); break;
      default: list.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    }
    return list;
  }, [products, cat, brand, q, sort]);

  return (
    <section id="catalogo" className="relative py-20 scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4">
        <Rv className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">01 · Catálogo</p>
            <h2 className="mt-3 font-display font-900 text-3xl sm:text-4xl">
              Encontrá tu próximo <span className="text-volt-300">compañero eléctrico</span>
            </h2>
          </div>
          <label className="glass-chip rounded-full flex items-center gap-2 px-4 py-2.5 w-full sm:w-72 focus-within:border-ember-400/50 transition-colors">
            <IcSearch className="w-4 h-4 text-mist-500" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar marca, modelo, función…"
              className="bg-transparent outline-none text-sm placeholder:text-mist-500 w-full" />
          </label>
        </Rv>

        {/* categorías */}
        <Rv delay={80} className="mt-8 flex gap-2.5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button onClick={() => setCat("all")}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-600 transition-all cursor-pointer ${cat === "all" ? "btn-ember" : "glass-chip text-mist-300 hover:text-mist-100 hover:border-volt-400/40"}`}>
            Todas
          </button>
          {CATEGORIES.map((c) => {
            const Icon = CATEGORY_ICON[c.id];
            return (
              <button key={c.id} onClick={() => setCat(c.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-600 inline-flex items-center gap-2 transition-all cursor-pointer ${cat === c.id ? "btn-ember" : "glass-chip text-mist-300 hover:text-mist-100 hover:border-volt-400/40"}`}>
                {Icon && <Icon className="w-4 h-4" />} {c.name}
              </button>
            );
          })}
        </Rv>

        {/* marcas + orden */}
        <Rv delay={140} className="mt-4 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setBrand("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-600 uppercase tracking-wider transition-all cursor-pointer ${brand === "all" ? "bg-volt-500/40 border border-volt-400/60 text-volt-300" : "glass-chip text-mist-500 hover:text-mist-300"}`}>
              Todas las marcas
            </button>
            {BRANDS.map((b) => (
              <button key={b.id} onClick={() => setBrand(brand === b.name ? "all" : b.name)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-600 uppercase tracking-wider transition-all cursor-pointer ${brand === b.name ? "bg-volt-500/40 border border-volt-400/60 text-volt-300" : "glass-chip text-mist-500 hover:text-mist-300 hover:border-volt-400/40"}`}>
                {b.name}
              </button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="ml-auto glass-chip rounded-full px-4 py-2 text-xs font-600 text-mist-300 outline-none cursor-pointer bg-night-800/80">
            <option value="featured">Destacados</option>
            <option value="new">Más nuevos</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="rating">Mejor valorados</option>
          </select>
        </Rv>

        <p className="mt-6 text-sm text-mist-500">
          Mostrando <span className="text-mist-100 font-700">{filtered.length}</span> de {products.length} productos
          {cat !== "all" && <> en <span className="text-ember-300 font-600">{CATEGORIES.find((c) => c.id === cat)?.name}</span></>}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-10 glass rounded-2xl p-14 text-center">
            <IcSearch className="w-10 h-10 mx-auto text-mist-500" />
            <p className="mt-4 font-display font-700 text-lg">No encontramos ese producto</p>
            <p className="mt-2 text-mist-500 text-sm">Probá con otra marca o categoría… o cargalo vos mismo desde el cPanel con IA.</p>
          </div>
        ) : (
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
          </div>
        )}
      </div>
    </section>
  );
}

/* ================= CARRUSEL PEQUEÑOS ELECTRO ================= */
function SmallCarousel() {
  const { products, openProduct } = useStore();
  const small = products.filter((p) => ["cocina", "desayuno"].includes(p.categoryId));
  const row = [...small, ...small];
  return (
    <section id="pequenos" className="relative py-20 overflow-hidden scroll-mt-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-night-800/70 to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4">
        <Rv className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">02 · Carrusel</p>
            <h2 className="mt-3 font-display font-900 text-3xl sm:text-4xl">
              Pequeños electro,<br />
              <span className="text-outline-ember">gigantes en utilidad</span>
            </h2>
          </div>
          <p className="text-sm text-mist-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-ember-400 animate-pulse" />
            Pasá el cursor para pausar el carrusel
          </p>
        </Rv>
      </div>

      <div className="relative mt-10 marquee-hover">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-night-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-night-900 to-transparent z-10 pointer-events-none" />
        <div className="marquee-track gap-5 px-4" style={{ ["--speed" as string]: "42s" }}>
          {row.map((p, i) => (
            <button key={`${p.id}-${i}`} onClick={() => openProduct(p)}
              className="group shrink-0 w-72 glass rounded-2xl p-4 text-left hover:border-ember-400/50 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <img src={p.image} alt={p.name} loading="lazy" className={`w-full h-full object-cover ${p.shots[0]?.crop ?? ""} transition-transform duration-700 group-hover:scale-112`} />
                <span className="absolute top-2.5 right-2.5 rounded-full bg-night-900/80 backdrop-blur px-2.5 py-1 text-[10px] font-700 text-ember-300 flex items-center gap-1">
                  <Bolt className="w-3 h-3" /> Pequeño electro
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-mist-500">{p.brand}</p>
                  <p className="font-display font-700 text-sm truncate mt-1 group-hover:text-ember-300 transition-colors">{p.name}</p>
                </div>
                <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full btn-ember"><IcArrow className="w-4 h-4" /></span>
              </div>
              <p className="mt-2 font-display font-700 text-ember-400">{fmtPrice(p.price)}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= BANDA DE FRASES ================= */
function PhraseBand() {
  const row = [...PHRASES, ...PHRASES];
  return (
    <section className="relative py-14 overflow-hidden border-y border-volt-400/10">
      <div className="marquee-hover">
        <div className="marquee-track reverse items-center" style={{ ["--speed" as string]: "55s" }}>
          {row.map((p, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className={`font-display font-900 text-4xl sm:text-6xl whitespace-nowrap px-8 uppercase ${i % 2 ? "text-outline" : "text-outline-ember"}`}>
                {p}
              </span>
              <Bolt className={`w-8 h-8 shrink-0 ${i % 2 ? "text-ember-400" : "text-volt-400"}`} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= RESEÑAS ================= */
function Reviews() {
  return (
    <section id="resenas" className="relative py-20 scroll-mt-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[26rem] rounded-full bg-volt-500/10 blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4">
        <Rv className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-end">
          <div>
            <p className="text-xs font-700 tracking-[0.3em] uppercase text-ember-400">03 · Reseñas</p>
            <h2 className="mt-3 font-display font-900 text-3xl sm:text-4xl">
              Hogares que ya<br />se enchufaron a <span className="text-volt-300">VOLTIX</span>
            </h2>
          </div>
          <div className="glass rounded-2xl p-6 flex items-center gap-6">
            <p className="font-display font-900 text-5xl text-ember-400">4.8</p>
            <div>
              <div className="flex gap-1 text-ember-400">
                {[...Array(5)].map((_, i) => <IcStar key={i} className="w-5 h-5" filled={i < 5} />)}
              </div>
              <p className="mt-1.5 text-sm text-mist-300">Promedio sobre <span className="font-700 text-mist-100">6.200+ compras verificadas</span></p>
              <p className="text-xs text-mist-500 mt-0.5">Entrega, embalaje y atención puntuados por clientes reales.</p>
            </div>
          </div>
        </Rv>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <Rv key={r.id} delay={(i % 3) * 90}>
              <figure className="glass rounded-2xl p-6 h-full flex flex-col hover:border-volt-400/40 hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <span className={`grid place-items-center w-11 h-11 rounded-full bg-gradient-to-br ${r.hue} text-night-900 font-display font-900 text-sm`}>
                    {r.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <div>
                    <figcaption className="font-700 text-sm">{r.name}</figcaption>
                    <p className="text-xs text-mist-500">{r.city} · {r.date}</p>
                  </div>
                  <span className="ml-auto flex gap-0.5 text-ember-400">
                    {[...Array(5)].map((_, s) => <IcStar key={s} className="w-3.5 h-3.5" filled={s < r.stars} />)}
                  </span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-mist-300 grow">“{r.text}”</blockquote>
                <p className="mt-4 inline-flex self-start glass-chip rounded-full px-3 py-1 text-[11px] font-600 text-volt-300">
                  Compró: {r.product}
                </p>
              </figure>
            </Rv>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= FOOTER ================= */
export function Footer() {
  const { setView, toast } = useStore();
  return (
    <footer className="relative border-t border-volt-400/10 bg-night-950/60">
      <div className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-ember-400 to-ember-600 text-night-900"><Bolt className="w-6 h-6" /></span>
            <span className="font-display font-700 text-lg">VOLT<span className="text-ember-400">IX</span></span>
          </div>
          <p className="mt-4 text-sm text-mist-500 max-w-xs leading-relaxed">
            Electrodomésticos con fichas inteligentes: la IA describe, busca las fotos y vos solo hacés clic.
          </p>
          <button onClick={() => { setView("admin"); toast("Bienvenido al panel de administración", "ai"); }}
            className="mt-5 btn-volt rounded-full px-5 py-2.5 text-sm font-600 inline-flex items-center gap-2 cursor-pointer">
            <IcGrid className="w-4 h-4" /> Ir al cPanel
          </button>
        </div>
        <div>
          <p className="font-display font-700 text-sm uppercase tracking-widest text-mist-300">Categorías</p>
          <ul className="mt-4 space-y-2.5 text-sm text-mist-500">
            {CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.id}><a href="#catalogo" className="hover:text-ember-300 transition-colors">{c.name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-700 text-sm uppercase tracking-widest text-mist-300">Marcas</p>
          <ul className="mt-4 space-y-2.5 text-sm text-mist-500">
            {BRANDS.slice(0, 5).map((b) => (
              <li key={b.id}><a href="#catalogo" className="hover:text-ember-300 transition-colors">{b.name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-700 text-sm uppercase tracking-widest text-mist-300">Ayuda</p>
          <ul className="mt-4 space-y-2.5 text-sm text-mist-500">
            <li><a href="#resenas" className="hover:text-ember-300 transition-colors">Opiniones de clientes</a></li>
            <li><a href="#pequenos" className="hover:text-ember-300 transition-colors">Pequeños electrodomésticos</a></li>
            <li><button onClick={() => toast("Envíos a todo el país en 24/48h hábiles", "info")} className="hover:text-ember-300 transition-colors cursor-pointer">Envíos y entregas</button></li>
            <li><button onClick={() => toast("Garantía oficial de 24 meses en todos los equipos", "info")} className="hover:text-ember-300 transition-colors cursor-pointer">Garantía oficial</button></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-volt-400/10">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-mist-500">
          <p>© {new Date().getFullYear()} VOLTIX · Tecnología para tu hogar</p>
          <p className="flex items-center gap-1.5"><IcSparkles className="w-3.5 h-3.5 text-ember-400" /> Fichas de producto potenciadas por VOLTIX AI</p>
        </div>
      </div>
    </footer>
  );
}

export function Storefront() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Catalog />
        <SmallCarousel />
        <PhraseBand />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
