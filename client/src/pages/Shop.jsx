import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { categories, products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function Shop() {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const root = useRef(null);
  const gridRef = useRef(null);

  const filtered = useMemo(() => {
    let out = products;
    if (active !== "all") out = out.filter((p) => p.category === active);
    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter(
        (p) => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      );
    }
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "az") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [active, query, sort]);

  // Page entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-shop-eyebrow]", { y: 15, opacity: 0, duration: 0.4 })
        .from(
          "[data-shop-title] [data-word]",
          { y: 50, opacity: 0, stagger: 0.05, duration: 0.6 },
          "-=0.15"
        )
        .from("[data-shop-sub]", { y: 15, opacity: 0, duration: 0.4 }, "-=0.3")
        .from("[data-shop-controls]", { y: 20, opacity: 0, duration: 0.4 }, "-=0.2")
        .from("[data-cat-pill]", { scale: 0.8, opacity: 0, stagger: 0.03, duration: 0.3, ease: "back.out(1.5)" }, "-=0.15");
    }, root);
    return () => ctx.revert();
  }, []);

  // Re-animate grid on filter change
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("[data-product-card]");
    gsap.fromTo(
      cards,
      { y: 25, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, stagger: 0.04, duration: 0.4, ease: "power3.out" }
    );
  }, [filtered]);

  return (
    <div ref={root} className="overflow-clip">
      {/* Header */}
      <section
        className="pt-20 sm:pt-28 md:pt-36 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg,#FFE38C 0%, #FFD5D8 100%)" }}
      >
        <div className="absolute -top-10 -right-10 w-48 sm:w-72 h-48 sm:h-72 bg-mango/40 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto relative">
          <p data-shop-eyebrow className="font-handwritten text-lg sm:text-2xl md:text-3xl text-saffron-deep mb-1">
            the sweet shop
          </p>
          <h1
            data-shop-title
            className="font-display font-black text-cocoa text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.92]"
          >
            <span data-word className="inline-block">Pick</span>{" "}
            <span data-word className="inline-block">your</span>{" "}
            <span data-word className="inline-block italic text-rose-deep">happy.</span>
          </h1>
          <p data-shop-sub className="mt-3 sm:mt-5 max-w-xl text-cocoa/80 text-xs sm:text-base">
            All twelve of our hand-rolled, slow-cooked, ghee-soaked best. Delivered same-day across Andhra Pradesh.
          </p>

          {/* Controls */}
          <div data-shop-controls className="mt-5 sm:mt-8 flex flex-col sm:flex-row gap-2 sm:gap-3 max-w-3xl">
            <div className="flex-1 flex items-center gap-2 bg-white rounded-full px-4 py-2.5 sm:px-5 sm:py-3 border border-cocoa/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B1F1A" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search laddu, cake, halwa…"
                className="flex-1 bg-transparent outline-none text-cocoa placeholder:text-cocoa/50 text-sm sm:text-base"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white rounded-full px-4 py-2.5 sm:px-5 sm:py-3 border border-cocoa/10 text-cocoa font-semibold text-xs sm:text-sm cursor-pointer outline-none"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
              <option value="az">A → Z</option>
            </select>
          </div>
        </div>
      </section>

      {/* Category pills */}
      <section className="px-4 sm:px-6 lg:px-10 py-4 sm:py-6 border-b border-cocoa/10 bg-cream">
        <div className="max-w-7xl mx-auto flex gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-1">
          {categories.map((c) => (
            <button
              key={c.id}
              data-cat-pill
              onClick={() => setActive(c.id)}
              className={`shrink-0 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full text-[10px] sm:text-sm font-semibold uppercase tracking-wider border-2 transition-all active:scale-95 ${
                active === c.id
                  ? "bg-cocoa text-cream border-cocoa"
                  : "bg-transparent text-cocoa border-cocoa/25 hover:border-cocoa"
              }`}
            >
              <span className="mr-1 sm:mr-2">{c.emoji}</span>
              {c.name}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-4 sm:px-6 lg:px-10 py-6 sm:py-10 md:py-14">
        <div className="max-w-7xl mx-auto">
          <p className="text-cocoa/50 text-xs sm:text-sm mb-4 sm:mb-6">
            Showing <span className="font-bold text-cocoa">{filtered.length}</span> {filtered.length === 1 ? "treat" : "treats"}
            {active !== "all" && ` in ${categories.find((c) => c.id === active)?.name}`}
          </p>

          {filtered.length === 0 ? (
            <div className="py-16 sm:py-20 text-center">
              <p className="font-display text-2xl sm:text-3xl text-cocoa">Nothing sweet found 🥲</p>
              <p className="text-cocoa/60 mt-2 text-sm">Try a different search or category.</p>
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
