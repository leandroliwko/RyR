import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
} from "react";
import { Product, SEED_PRODUCTS, fmtPrice } from "./data";

export interface CartItem { id: string; qty: number }
export interface Toast { id: number; text: string; kind: "ok" | "info" | "ai" }
export type ApiStatus = "checking" | "online" | "offline";
export interface ApiInfo { host: string; db: string; productos: number; motor?: string }

interface StoreState {
  products: Product[];
  customProducts: Product[];
  cart: CartItem[];
  cartOpen: boolean;
  toasts: Toast[];
  view: "store" | "admin";
  activeProduct: Product | null;
  apiStatus: ApiStatus;
  apiInfo: ApiInfo | null;
  setView: (v: "store" | "admin") => void;
  openProduct: (p: Product) => void;
  closeProduct: () => void;
  openProductBySlug: (slug: string) => void;
  setCartOpen: (v: boolean) => void;
  addToCart: (p: Product, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  cartCount: number;
  cartTotal: number;
  publishProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  toggleStock: (id: string) => void;
  toast: (text: string, kind?: Toast["kind"]) => void;
  logo: string | null;
  setLogo: (dataUrl: string | null) => void;
}

const Ctx = createContext<StoreState | null>(null);

const LS_CUSTOM = "voltix_custom_products_v1";
const LS_CART = "voltix_cart_v1";
const LS_LOGO = "voltix_logo_v1";
const API_BASE = "api";

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/* ---------------- puente con la API PHP → MySQL ---------------- */
async function apiFetch<T = unknown>(path: string, init?: RequestInit, timeoutMs = 6000): Promise<T> {
  const ctrl = new AbortController();
  const t = window.setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}/${path}`, { ...init, signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(t);
  }
}

function tryParse<T>(raw: unknown, fallback: T): T {
  if (Array.isArray(raw) || typeof raw === "object" && raw !== null && !Array.isArray(fallback)) {
    return raw as T;
  }
  if (typeof raw === "string") {
    try { return JSON.parse(raw) as T; } catch { return fallback; }
  }
  return (raw as T) ?? fallback;
}

/** Convierte una fila de MySQL en un Product de la tienda */
function rowToProduct(r: Record<string, unknown>): Product {
  const id = Number(r.id);
  const img = String(r.imagen ?? "");
  const shots = [
    { id: 1, label: "Frontal", crop: "object-cover" },
    { id: 2, label: "Detalle", crop: "object-cover scale-[1.35] origin-top" },
    { id: 3, label: "Lateral", crop: "object-cover scale-[1.5] origin-left" },
    { id: 4, label: "En uso", crop: "object-cover scale-[1.2] origin-bottom-right", filter: "saturate-110" },
    { id: 5, label: "Empaque", crop: "object-cover scale-[1.4] origin-center", filter: "brightness-110" },
  ];
  const creado = Date.parse(String(r.creado_en ?? ""));
  return {
    id: `srv-${id}`,
    remoteId: id,
    slug: String(r.slug ?? `producto-${id}`),
    name: String(r.nombre ?? "Producto"),
    brand: String(r.marca ?? "Genérica"),
    categoryId: String(r.categoria_slug ?? "cocina"),
    price: Number(r.precio ?? 0),
    oldPrice: r.precio_anterior ? Number(r.precio_anterior) : undefined,
    stock: Number(r.stock ?? 0),
    rating: Number(r.rating ?? 4.6),
    reviews: Number(r.resenas ?? 8),
    image: img,
    shots,
    description: tryParse<string[]>(r.descripcion, ["Ficha sincronizada desde la base de datos de la tienda."]),
    features: tryParse<string[]>(r.caracteristicas, []),
    specs: tryParse<[string, string][]>(r.ficha, []),
    tags: tryParse<string[]>(r.etiquetas, []),
    aiGenerated: Boolean(Number(r.ai ?? 1)),
    featured: Boolean(Number(r.destacado ?? 0)),
    publishedAt: Number.isFinite(creado) ? creado : Date.now(),
    synced: true,
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [customProducts, setCustomProducts] = useState<Product[]>(() => loadJSON(LS_CUSTOM, []));
  const [serverProducts, setServerProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>(() => loadJSON(LS_CART, []));
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [view, setView] = useState<"store" | "admin">("store");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");
  const [apiInfo, setApiInfo] = useState<ApiInfo | null>(null);
  const [logo, setLogoState] = useState<string | null>(() => {
    try { return localStorage.getItem(LS_LOGO); } catch { return null; }
  });
  const toastId = useRef(0);
  const apiOnline = useRef(false);

  /* -------- arranque: ping a la base + descarga de productos -------- */
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const ping = await apiFetch<{ ok?: boolean; host?: string; db?: string; productos?: number; motor?: string }>("ping.php");
        if (!alive) return;
        if (ping?.ok) {
          apiOnline.current = true;
          setApiStatus("online");
          setApiInfo({ host: ping.host ?? "", db: ping.db ?? "", productos: Number(ping.productos ?? 0), motor: ping.motor });
          const rows = await apiFetch<Record<string, unknown>[]>("productos.php");
          if (!alive) return;
          if (Array.isArray(rows)) setServerProducts(rows.map(rowToProduct));
        } else {
          throw new Error("ping fallido");
        }
      } catch {
        if (!alive) return;
        apiOnline.current = false;
        setApiStatus("offline");
      }
    })();
    return () => { alive = false; };
  }, []);

  const serverIds = useMemo(() => new Set(serverProducts.map((p) => p.remoteId)), [serverProducts]);
  const products = useMemo(
    () => [
      ...customProducts.filter((p) => !p.remoteId || !serverIds.has(p.remoteId)),
      ...serverProducts,
      ...SEED_PRODUCTS,
    ],
    [customProducts, serverProducts, serverIds]
  );

  useEffect(() => {
    try { localStorage.setItem(LS_CUSTOM, JSON.stringify(customProducts)); } catch { /* noop */ }
  }, [customProducts]);
  useEffect(() => {
    try { localStorage.setItem(LS_CART, JSON.stringify(cart)); } catch { /* noop */ }
  }, [cart]);

  const toast = useCallback((text: string, kind: Toast["kind"] = "ok") => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, text, kind }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);

  const openProduct = useCallback((p: Product) => {
    setActiveProduct(p);
    document.body.style.overflow = "hidden";
    try { history.replaceState(null, "", "#p-" + p.slug); } catch { /* noop */ }
  }, []);

  const closeProduct = useCallback(() => {
    setActiveProduct(null);
    document.body.style.overflow = "";
    try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch { /* noop */ }
  }, []);

  const openProductBySlug = useCallback((slug: string) => {
    const p = products.find((x) => x.slug === slug);
    if (p) openProduct(p);
  }, [products, openProduct]);

  /* abrir producto compartido desde el hash (#p-slug) */
  useEffect(() => {
    const h = window.location.hash;
    if (h.startsWith("#p-")) {
      const slug = h.slice(3);
      const p = products.find((x) => x.slug === slug);
      if (p) setActiveProduct(p);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addToCart = useCallback((p: Product, qty = 1) => {
    setCart((c) => {
      const found = c.find((i) => i.id === p.id);
      return found
        ? c.map((i) => (i.id === p.id ? { ...i, qty: Math.min(i.qty + qty, p.stock) } : i))
        : [...c, { id: p.id, qty }];
    });
    toast(`${p.name} agregado al carrito`);
  }, [toast]);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((c) => qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i)));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((i) => i.id !== id));
  }, []);

  /* -------- publicar: intenta MySQL, cae a modo local -------- */
  const publishProduct = useCallback(async (p: Product) => {
    const local: Product = { ...p };
    let synced = false;

    if (apiOnline.current) {
      try {
        const body = {
          nombre: p.name, slug: p.slug, marca: p.brand, categoria: p.categoryId,
          precio: p.price, precio_anterior: p.oldPrice ?? null, stock: p.stock,
          rating: p.rating, resenas: p.reviews, imagen: p.image,
          descripcion: p.description, caracteristicas: p.features,
          ficha: p.specs, etiquetas: p.tags,
          ai: p.aiGenerated ? 1 : 0, destacado: p.featured ? 1 : 0,
          galeria: [p.image, p.image, p.image, p.image, p.image],
        };
        const res = await apiFetch<{ ok?: boolean; id?: number }>("productos.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (res?.ok && res.id) {
          local.remoteId = Number(res.id);
          local.synced = true;
          synced = true;
        }
      } catch { /* sin base disponible → modo local */ }
    }

    setCustomProducts((c) => [local, ...c.filter((x) => x.id !== local.id)]);
    if (synced && local.remoteId) {
      setServerProducts((s) => [
        { ...local, id: `srv-${local.remoteId}` },
        ...s.filter((x) => x.remoteId !== local.remoteId),
      ]);
      setApiInfo((i) => (i ? { ...i, productos: i.productos + 1 } : i));
      toast(`${p.name} publicado y guardado en MySQL ⚡`, "ai");
    } else {
      toast(apiOnline.current
        ? `${p.name} publicado (la base no respondió: quedó guardado local)`
        : `${p.name} publicado en la tienda (modo local)`, "ai");
    }
  }, [toast]);

  /* -------- eliminar: también en MySQL si corresponde -------- */
  const deleteProduct = useCallback((id: string) => {
    const p = customProducts.find((x) => x.id === id) ?? serverProducts.find((x) => x.id === id);
    if (p?.remoteId && apiOnline.current) {
      apiFetch(`productos.php?id=${p.remoteId}`, { method: "DELETE" }).catch(() => { /* noop */ });
      setServerProducts((s) => s.filter((x) => x.remoteId !== p.remoteId));
      setApiInfo((i) => (i ? { ...i, productos: Math.max(0, i.productos - 1) } : i));
    }
    setCustomProducts((c) => c.filter((x) => x.id !== id));
    setCart((c) => c.filter((i) => i.id !== id));
  }, [customProducts, serverProducts]);

  const toggleStock = useCallback((id: string) => {
    setCustomProducts((c) => c.map((x) => (x.id === id ? { ...x, stock: x.stock > 0 ? 0 : 25 } : x)));
  }, []);

  const setLogo = useCallback((dataUrl: string | null) => {
    try {
      if (dataUrl) localStorage.setItem(LS_LOGO, dataUrl);
      else localStorage.removeItem(LS_LOGO);
      setLogoState(dataUrl);
    } catch {
      toast("No se pudo guardar: el logo supera el espacio del navegador. Probá un PNG más liviano o un SVG.", "info");
    }
  }, [toast]);

  const cartCount = useMemo(() => cart.reduce((a, i) => a + i.qty, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((a, i) => a + i.qty * (products.find((p) => p.id === i.id)?.price ?? 0), 0),
    [cart, products]
  );

  const value: StoreState = {
    products, customProducts, cart, cartOpen, toasts, view, activeProduct,
    apiStatus, apiInfo,
    setView, openProduct, closeProduct, openProductBySlug, setCartOpen,
    addToCart, setQty, removeFromCart, cartCount, cartTotal,
    publishProduct, deleteProduct, toggleStock, toast, logo, setLogo,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore debe usarse dentro de StoreProvider");
  return ctx;
}

export const shareUrlFor = (p: Product) =>
  `${window.location.origin}${window.location.pathname}#p-${p.slug}`;

export const shareTextFor = (p: Product) =>
  `⚡ Mirá ${p.name} (${p.brand}) a ${fmtPrice(p.price)} en VOLTIX. Ficha completa con IA:`;
