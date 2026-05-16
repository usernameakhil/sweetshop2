import { useEffect, useRef, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import SweetIllustration from "../components/SweetIllustration.jsx";
import ProductCard from "../components/ProductCard.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setQty(1);
    setAdded(false);
  }, [id]);

  useEffect(() => {
    if (!product) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Image entrance
      tl.from("[data-pd-img]", {
        scale: 0.75, opacity: 0, rotation: -6,
        duration: 0.8, ease: "elastic.out(1,0.7)",
      })
      .from("[data-pd-tag]", { x: -20, opacity: 0, duration: 0.3 }, "-=0.4")
      .from("[data-pd-category]", { y: 10, opacity: 0, duration: 0.3 }, "-=0.3")
      .from("[data-pd-title]", { y: 30, opacity: 0, duration: 0.5 }, "-=0.2")
      .from("[data-pd-price]", { y: 15, opacity: 0, duration: 0.3 }, "-=0.2")
      .from("[data-pd-desc]", { y: 15, opacity: 0, duration: 0.3 }, "-=0.15")
      .from("[data-pd-ing] > *", { y: 10, opacity: 0, scale: 0.9, stagger: 0.04, duration: 0.25, ease: "back.out(1.5)" }, "-=0.1")
      .from("[data-pd-badges] > *", { y: 10, opacity: 0, stagger: 0.05, duration: 0.25 }, "-=0.1")
      .from("[data-pd-cta-desktop]", { y: 15, opacity: 0, duration: 0.3 }, "-=0.1");

      // Related section
      gsap.from("[data-related-card]", {
        y: 40, opacity: 0, scale: 0.95, stagger: 0.06, duration: 0.5,
        scrollTrigger: { trigger: "[data-related]", start: "top 88%" },
      });

      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, [product]);

  if (!product) {
    return (
      <div className="pt-24 pb-20 text-center px-4 min-h-screen flex items-center justify-center">
        <div>
          <p className="font-display text-2xl sm:text-3xl text-cocoa">Sweet not found 🍬</p>
          <button
            onClick={() => navigate("/shop")}
            className="mt-6 px-6 py-3 rounded-full bg-cocoa text-cream font-semibold text-sm active:scale-95"
          >
            Back to shop
          </button>
        </div>
      </div>
    );
  }

  const onAdd = () => {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fallback = products.filter((p) => p.id !== product.id).slice(0, 4);
  const relatedFinal = related.length >= 2 ? related : fallback;

  return (
    <div ref={root} className="overflow-clip">
      {/* Breadcrumb */}
      <div className="pt-16 sm:pt-20 md:pt-24 px-4 sm:px-6 lg:px-10 py-3 sm:py-4 bg-cream-dark/40">
        <div className="max-w-7xl mx-auto text-[10px] sm:text-xs uppercase tracking-widest text-cocoa/50">
          <Link to="/" className="link-underline">Home</Link>
          <span className="mx-1.5 sm:mx-2">/</span>
          <Link to="/shop" className="link-underline">Shop</Link>
          <span className="mx-1.5 sm:mx-2">/</span>
          <span className="text-cocoa font-semibold">{product.name}</span>
        </div>
      </div>

      {/* Detail */}
      <section className="px-4 sm:px-6 lg:px-10 pb-6 sm:pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-4 sm:gap-8 md:gap-12 lg:gap-16 items-start">
          {/* Image */}
          <div
            className="rounded-2xl sm:rounded-3xl md:rounded-[40px] aspect-square flex items-center justify-center relative overflow-hidden mt-4 sm:mt-0 md:sticky md:top-24"
            style={{ background: product.bg }}
          >
            <span data-pd-tag className="absolute top-3 left-3 sm:top-5 sm:left-5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider bg-cocoa text-cream z-10">
              {product.tag}
            </span>
            <div data-pd-img className="w-[72%] h-[72%] sm:w-3/4 sm:h-3/4">
              <SweetIllustration product={product} className="w-full h-full" />
            </div>
            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 font-handwritten text-base sm:text-xl text-cocoa/40">
              made today ✦
            </div>
          </div>

          {/* Info */}
          <div className="py-2 sm:py-4 md:py-6">
            <p data-pd-category className="text-cocoa/50 text-[10px] sm:text-xs uppercase tracking-[0.2em] mb-1 sm:mb-2 font-semibold">
              {product.category}
            </p>
            <h1 data-pd-title className="font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl leading-[0.95]">
              {product.name}
            </h1>
            <p data-pd-price className="mt-3 sm:mt-4 font-display font-black text-xl sm:text-3xl text-cocoa">
              ₹{product.price}
              <span className="text-cocoa/50 text-xs sm:text-base font-sans font-normal ml-1">{product.unit}</span>
            </p>
            <p data-pd-desc className="mt-3 sm:mt-5 text-cocoa/75 text-sm sm:text-base md:text-lg leading-relaxed">
              {product.desc}
            </p>

            <div className="mt-5 sm:mt-8">
              <h3 className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-bold text-cocoa/60 mb-2 sm:mb-3">
                What's inside
              </h3>
              <div data-pd-ing className="flex flex-wrap gap-1.5 sm:gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-cream-dark text-cocoa text-[11px] sm:text-sm font-medium border border-cocoa/8"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div data-pd-badges className="mt-5 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { icon: "⚡", t: "Same-day", s: "in Guntur" },
                { icon: "🥚", t: "Eggless", s: "options" },
                { icon: "♻️", t: "Eco pack", s: "plastic-free" },
              ].map((b, i) => (
                <div key={i} className="text-center p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-cream-dark/50 border border-cocoa/5">
                  <span className="text-base sm:text-lg">{b.icon}</span>
                  <p className="font-display font-black text-cocoa text-xs sm:text-sm leading-tight mt-0.5">{b.t}</p>
                  <p className="text-cocoa/50 text-[9px] sm:text-xs">{b.s}</p>
                </div>
              ))}
            </div>

            {/* Desktop add-to-cart */}
            <div data-pd-cta-desktop className="hidden sm:flex mt-8 gap-3 items-center">
              <div className="flex items-center bg-cream-dark rounded-full p-1 border border-cocoa/10">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-full bg-white text-cocoa font-bold text-lg flex items-center justify-center active:scale-90"
                  aria-label="Decrease"
                >
                  −
                </button>
                <span className="w-10 text-center font-bold text-cocoa">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 rounded-full bg-white text-cocoa font-bold text-lg flex items-center justify-center active:scale-90"
                  aria-label="Increase"
                >
                  +
                </button>
              </div>
              <button
                onClick={onAdd}
                className="flex-1 px-6 py-3.5 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-sm hover:bg-saffron-deep transition-colors active:scale-95"
              >
                {added ? "✓ Added!" : `Add ${qty} to cart — ₹${product.price * qty}`}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile sticky bottom bar */}
      <div className="sm:hidden sticky-bottom bg-cream/95 backdrop-blur-xl border-t border-cocoa/10 px-4 py-3 flex items-center gap-2">
        <div className="flex items-center bg-cream-dark rounded-full p-0.5 border border-cocoa/10 shrink-0">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-8 h-8 rounded-full bg-white text-cocoa font-bold text-sm flex items-center justify-center active:scale-90"
            aria-label="Decrease"
          >
            −
          </button>
          <span className="w-7 text-center font-bold text-cocoa text-sm">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="w-8 h-8 rounded-full bg-white text-cocoa font-bold text-sm flex items-center justify-center active:scale-90"
            aria-label="Increase"
          >
            +
          </button>
        </div>
        <button
          onClick={onAdd}
          className="flex-1 px-4 py-3 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-xs active:scale-95 transition-transform"
        >
          {added ? "✓ Added!" : `Add — ₹${product.price * qty}`}
        </button>
      </div>

      {/* Related */}
      <section data-related className="px-4 sm:px-6 lg:px-10 pb-20 sm:pb-24 bg-cream-dark/30 pt-10 sm:pt-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-cocoa text-xl sm:text-3xl md:text-4xl mb-5 sm:mb-8">
            You might also love
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
            {relatedFinal.map((p) => (
              <div key={p.id} data-related-card>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
