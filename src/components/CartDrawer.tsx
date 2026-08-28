import { useState } from "react";
import { fmtPrice } from "../data";
import { useStore } from "../store";
import { IcCart, IcClose, IcMinus, IcPlus, IcTrash, IcCheck, Bolt } from "./Icons";

const FREE_SHIPPING = 80000;

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, products, setQty, removeFromCart, cartTotal, cartCount, toast } = useStore();
  const [done, setDone] = useState(false);
  if (!cartOpen) return null;

  const items = cart
    .map((i) => ({ ...i, p: products.find((p) => p.id === i.id) }))
    .filter((i) => i.p) as { id: string; qty: number; p: NonNullable<ReturnType<typeof products.find>> }[];

  const progress = Math.min(100, (cartTotal / FREE_SHIPPING) * 100);

  const checkout = () => {
    setDone(true);
    toast("¡Pedido confirmado! Te llega en 24/48h ⚡", "ok");
    window.setTimeout(() => {
      items.forEach((i) => removeFromCart(i.id));
      setDone(false);
      setCartOpen(false);
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true" aria-label="Carrito de compras">
      <button className="absolute inset-0 bg-night-950/80 backdrop-blur-md cursor-default" onClick={() => setCartOpen(false)} aria-label="Cerrar carrito" />
      <aside className="absolute right-0 top-0 bottom-0 w-full max-w-md glass-deep border-l border-volt-400/15 flex flex-col anim-slideup" style={{ animationName: "toastin" }}>
        <header className="flex items-center justify-between px-6 h-18 py-5 border-b border-volt-400/10">
          <h2 className="font-display font-700 text-lg flex items-center gap-2.5">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-volt-500/25 text-volt-300"><IcCart className="w-5 h-5" /></span>
            Tu carrito <span className="text-mist-500 text-sm font-body">({cartCount})</span>
          </h2>
          <button onClick={() => setCartOpen(false)} aria-label="Cerrar"
            className="grid place-items-center w-10 h-10 rounded-full glass-chip hover:border-ember-400/60 hover:text-ember-300 transition-all cursor-pointer">
            <IcClose className="w-5 h-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="grow grid place-items-center px-8 text-center">
            <div>
              <span className="mx-auto grid place-items-center w-16 h-16 rounded-2xl glass-chip text-mist-500"><Bolt className="w-8 h-8 text-ember-400" /></span>
              <p className="mt-5 font-display font-700">Tu carrito está vacío</p>
              <p className="mt-2 text-sm text-mist-500">Los pequeños electro te están esperando en el catálogo.</p>
              <button onClick={() => setCartOpen(false)} className="mt-6 btn-ember rounded-full px-6 py-3 font-600 cursor-pointer">Ir al catálogo</button>
            </div>
          </div>
        ) : (
          <>
            <div className="px-6 pt-5">
              <div className="flex justify-between text-xs text-mist-500 mb-2">
                <span>{cartTotal >= FREE_SHIPPING ? "¡Conseguiste envío gratis! 🎉" : `Te faltan ${fmtPrice(FREE_SHIPPING - cartTotal)} para envío gratis`}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 rounded-full bg-night-700 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-volt-400 to-ember-400 transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="grow overflow-y-auto px-6 py-5 space-y-4">
              {items.map(({ p, qty }) => (
                <li key={p.id} className="glass rounded-2xl p-3.5 flex gap-3.5 items-center">
                  <span className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <img src={p.image} alt="" className="w-full h-full object-cover" />
                  </span>
                  <div className="min-w-0 grow">
                    <p className="text-[10px] uppercase tracking-widest text-mist-500">{p.brand}</p>
                    <p className="text-sm font-600 truncate">{p.name}</p>
                    <p className="text-sm font-display font-700 text-ember-400 mt-0.5">{fmtPrice(p.price * qty)}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button onClick={() => removeFromCart(p.id)} aria-label="Quitar del carrito"
                      className="text-mist-500 hover:text-ember-400 transition-colors cursor-pointer"><IcTrash className="w-4 h-4" /></button>
                    <div className="glass-chip rounded-full flex items-center">
                      <button onClick={() => setQty(p.id, qty - 1)} aria-label="Restar" className="w-7 h-7 grid place-items-center hover:text-ember-300 cursor-pointer"><IcMinus className="w-3.5 h-3.5" /></button>
                      <span className="w-6 text-center text-xs font-700">{qty}</span>
                      <button onClick={() => setQty(p.id, qty + 1)} aria-label="Sumar" className="w-7 h-7 grid place-items-center hover:text-ember-300 cursor-pointer"><IcPlus className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-volt-400/10 px-6 py-5 space-y-4">
              <div className="flex justify-between text-sm text-mist-300">
                <span>Subtotal</span><span className="font-600">{fmtPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-mist-300">
                <span>Envío</span>
                <span className={`font-600 ${cartTotal >= FREE_SHIPPING ? "text-volt-300" : ""}`}>{cartTotal >= FREE_SHIPPING ? "Gratis" : fmtPrice(4999)}</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="font-display font-700">Total</span>
                <span className="font-display font-900 text-2xl text-ember-400">{fmtPrice(cartTotal + (cartTotal >= FREE_SHIPPING ? 0 : 4999))}</span>
              </div>
              <button onClick={checkout} disabled={done}
                className="w-full btn-ember rounded-full py-4 font-700 inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80">
                {done ? (<><IcCheck className="w-5 h-5" /> ¡Pedido confirmado!</>) : (<><Bolt className="w-5 h-5" /> Finalizar compra</>)}
              </button>
              <p className="text-center text-[11px] text-mist-500">12 cuotas sin interés · Garantía oficial 24 meses</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="fixed bottom-5 right-5 z-[95] space-y-3 w-[min(92vw,22rem)]" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`anim-toastin glass-deep rounded-2xl px-4 py-3.5 flex items-center gap-3 border-l-4 ${t.kind === "ai" ? "border-l-ember-400" : t.kind === "info" ? "border-l-volt-400" : "border-l-volt-300"}`}>
          <span className={`grid place-items-center w-8 h-8 rounded-full shrink-0 ${t.kind === "ai" ? "bg-ember-500/20 text-ember-300" : "bg-volt-500/25 text-volt-300"}`}>
            {t.kind === "ai" ? <Bolt className="w-4 h-4" /> : <IcCheck className="w-4 h-4" />}
          </span>
          <p className="text-sm font-600 leading-snug">{t.text}</p>
        </div>
      ))}
    </div>
  );
}
