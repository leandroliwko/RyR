import { StoreProvider, useStore } from "./store";
import { Storefront } from "./components/Storefront";
import { Admin } from "./components/Admin";
import { ProductModal } from "./components/ProductModal";
import { CartDrawer, Toasts } from "./components/CartDrawer";

function Shell() {
  const { view } = useStore();
  return (
    <div className="noise relative min-h-screen bg-night-900 text-mist-100 antialiased">
      {/* fondo ambiente global */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute top-1/3 -left-40 w-[26rem] h-[26rem] rounded-full bg-volt-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-ember-500/8 blur-[130px]" />
      </div>

      <div className="relative z-10">
        {view === "store" ? <Storefront /> : <Admin />}
      </div>

      <ProductModal />
      <CartDrawer />
      <Toasts />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
