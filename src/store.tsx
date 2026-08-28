import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
} from "react";
import { Product, SEED_PRODUCTS, fmtPrice } from "./data";

export interface CartItem { id: string; qty: number }
export interface Toast { id: number; text: string; kind: "ok" | "info" | "ai" }

interface StoreState {
  products: Product[];
  customProducts: Product[];
  cart: CartItem[];
  cartOpen: boolean;
  toasts: Toast[];
  view: "store" | "admin";
  activeProduct: Product | null;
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

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [customProducts, setCustomProducts] = useState<Product[]>(() => loadJSON(LS_CUSTOM, []));
  const [cart, setCart] = useState<CartItem[]>(() => loadJSON(LS_CART, []));
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [view, setView] = useState<"store" | "admin">("store");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [logo, setLogoState] = useState<string | null>(() => {
    try { return localStorage.getItem(LS_LOGO); } catch { return null; }
  });
  const toastId = useRef(0);

  const products = useMemo(() => [...customProducts, ...SEED_PRODUCTS], [customProducts]);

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

  const publishProduct = useCallback((p: Product) => {
    setCustomProducts((c) => [p, ...c.filter((x) => x.id !== p.id)]);
    toast(`${p.name} publicado en la tienda`, "ai");
  }, [toast]);

  const deleteProduct = useCallback((id: string) => {
    setCustomProducts((c) => c.filter((x) => x.id !== id));
    setCart((c) => c.filter((i) => i.id !== id));
  }, []);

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
