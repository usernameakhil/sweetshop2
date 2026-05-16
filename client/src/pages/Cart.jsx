import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useCart } from "../context/CartContext.jsx";
import SweetIllustration from "../components/SweetIllustration.jsx";

export default function Cart() {
  const { items, subtotal, inc, dec, remove, clear, totalItems } = useCart();
  const [placed, setPlaced] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-cart-eyebrow]", { y: 10, opacity: 0, duration: 0.3 })
        .from("[data-cart-title] [data-word]", { y: 40, opacity: 0, stagger: 0.05, duration: 0.5 }, "-=0.1")
        .from("[data-cart-row]", { x: -20, opacity: 0, stagger: 0.04, duration: 0.4 }, "-=0.2")
        .from("[data-cart-summary]", { y: 20, opacity: 0, duration: 0.5 }, "-=0.2");
    }, root);
    return () => ctx.revert();
  }, []);

  const delivery = subtotal > 999 ? 0 : items.length === 0 ? 0 : 79;
  const total = subtotal + delivery;

  const placeOrder = () => {
    setPlaced(true);
    clear();
  };

  if (placed) {
    return (
      <div className="pt-24 pb-20 px-4 text-center min-h-screen flex items-center justify-center">
        <div className="max-w-sm sm:max-w-xl mx-auto">
          <div className="text-5xl sm:text-7xl mb-3">🎉</div>
          <h1 className="font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl">
            Order placed!
          </h1>
          <p className="mt-3 text-cocoa/80 text-sm sm:text-lg leading-relaxed">
            Your sweets are being hand-rolled in Brodipet right now. We'll WhatsApp you the moment they leave the kitchen.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-6 px-6 py-3 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-xs sm:text-sm active:scale-95"
          >
            Keep shopping →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={root} className="pt-20 sm:pt-28 md:pt-32 pb-32 sm:pb-20 px-4 sm:px-6 lg:px-10 min-h-screen overflow-clip">
      <div className="max-w-6xl mx-auto">
        <p data-cart-eyebrow className="font-handwritten text-lg sm:text-2xl text-saffron-deep mb-1">your basket</p>
        <h1 data-cart-title className="font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-[0.92]">
          <span data-word className="inline-block">Sweet</span>{" "}
          <span data-word className="inline-block italic text-rose-deep">things,</span>{" "}
          <span data-word className="inline-block">incoming.</span>
        </h1>

        {items.length === 0 ? (
          <div className="mt-10 sm:mt-16 text-center py-14 sm:py-20 rounded-2xl sm:rounded-3xl bg-cream-dark/40">
            <p className="text-4xl sm:text-6xl mb-3">🥲</p>
            <p className="font-display text-xl sm:text-3xl text-cocoa">Your basket is empty</p>
            <p className="text-cocoa/60 mt-1 mb-5 text-sm">Add some sweetness to make it whole.</p>
            <Link
              to="/shop"
              className="inline-block px-6 py-3 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-xs sm:text-sm active:scale-95"
            >
              Browse the shop →
            </Link>
          </div>
        ) : (
          <div className="mt-6 sm:mt-12 grid lg:grid-cols-[1fr_340px] gap-6 sm:gap-10">
            {/* Items */}
            <ul className="space-y-3 sm:space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  data-cart-row
                  className="flex items-center gap-3 sm:gap-5 p-3 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl bg-white border border-cocoa/8"
                >
                  <Link
                    to={`/product/${item.id}`}
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: item.bg }}
                  >
                    <SweetIllustration product={item} className="w-full h-full p-0.5" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-display font-bold text-sm sm:text-lg md:text-xl text-cocoa link-underline line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-cocoa/50 text-[10px] sm:text-xs">₹{item.price} {item.unit}</p>
                    <div className="mt-1.5 sm:mt-2 flex items-center gap-2 sm:gap-3">
                      <div className="inline-flex items-center bg-cream-dark rounded-full border border-cocoa/8">
                        <button
                          onClick={() => dec(item.id)}
                          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-cocoa text-sm active:scale-90"
                          aria-label="Decrease"
                        >
                          −
                        </button>
                        <span className="w-5 sm:w-7 text-center font-bold text-cocoa text-xs sm:text-sm">{item.qty}</span>
                        <button
                          onClick={() => inc(item.id)}
                          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-cocoa text-sm active:scale-90"
                          aria-label="Increase"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(item.id)}
                        className="text-cocoa/40 text-[10px] sm:text-xs uppercase tracking-wider hover:text-rose-deep active:text-rose-deep transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="font-display font-black text-cocoa text-sm sm:text-lg md:text-xl shrink-0">
                    ₹{item.price * item.qty}
                  </p>
                </li>
              ))}
            </ul>

            {/* Summary - desktop */}
            <aside data-cart-summary className="hidden lg:block lg:sticky lg:top-24 self-start">
              <SummaryCard
                totalItems={totalItems}
                subtotal={subtotal}
                delivery={delivery}
                total={total}
                onPlace={placeOrder}
              />
            </aside>
          </div>
        )}
      </div>

      {/* Mobile sticky bottom summary */}
      {items.length > 0 && (
        <div className="lg:hidden sticky-bottom bg-cream/95 backdrop-blur-xl border-t border-cocoa/10 px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cocoa/70 text-xs">{totalItems} items</span>
            <span className="font-display font-black text-cocoa text-lg">₹{total}</span>
          </div>
          <button
            onClick={placeOrder}
            className="w-full px-4 py-3 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-xs active:scale-95 transition-transform"
          >
            Place order · {delivery === 0 ? "Free delivery" : `₹${delivery} delivery`}
          </button>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ totalItems, subtotal, delivery, total, onPlace }) {
  return (
    <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-mango/40 to-rose/40 border border-cocoa/10">
      <h2 className="font-display font-black text-cocoa text-xl sm:text-2xl mb-4 sm:mb-5">Order summary</h2>
      <div className="space-y-2.5 text-cocoa">
        <div className="flex justify-between text-sm">
          <span>Items ({totalItems})</span>
          <span className="font-semibold">₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Delivery</span>
          <span className="font-semibold">{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
        </div>
        {delivery === 0 && subtotal > 999 && (
          <p className="text-xs text-saffron-deep font-semibold">🎉 Free delivery unlocked</p>
        )}
        <hr className="border-cocoa/15" />
        <div className="flex justify-between items-end">
          <span className="text-xs uppercase tracking-widest font-bold">Total</span>
          <span className="font-display font-black text-2xl sm:text-3xl">₹{total}</span>
        </div>
      </div>
      <button
        onClick={onPlace}
        className="mt-5 w-full px-5 py-3.5 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-sm hover:bg-saffron-deep transition-colors active:scale-95"
      >
        Place order
      </button>
      <p className="mt-2.5 text-[10px] sm:text-xs text-cocoa/60 text-center">
        Pay on delivery or UPI · Same-day in Guntur
      </p>
    </div>
  );
}
