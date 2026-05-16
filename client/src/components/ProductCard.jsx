import { Link } from "react-router-dom";
import SweetIllustration from "./SweetIllustration.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useRef } from "react";
import { gsap } from "gsap";

export default function ProductCard({ product, index = 0, compact = false }) {
  const { add } = useCart();
  const cardRef = useRef(null);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    add(product, 1);
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 1 },
        { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1, ease: "power2.out" }
      );
    }
  };

  return (
    <Link
      to={`/product/${product.id}`}
      ref={cardRef}
      className="group relative block rounded-2xl sm:rounded-3xl p-3 sm:p-5 overflow-hidden tilt-hover"
      style={{ background: product.bg }}
      data-product-card
    >
      {/* Tag */}
      <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
        <span className="inline-block px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider bg-cocoa text-cream">
          {product.tag}
        </span>
      </div>

      {/* Illustration */}
      <div className="squircle aspect-square mx-auto flex items-center justify-center bg-white/40">
        <SweetIllustration product={product} className="w-full h-full p-1 sm:p-2" />
      </div>

      <div className="mt-2 sm:mt-4">
        <h3 className="font-display font-bold text-sm sm:text-lg md:text-xl text-cocoa leading-tight line-clamp-2">
          {product.name}
        </h3>
        <p className="hidden sm:block mt-1 text-cocoa/60 text-xs sm:text-sm line-clamp-2">{product.desc}</p>
        <div className="mt-2 sm:mt-3 flex items-center justify-between gap-1">
          <p className="text-cocoa font-display font-black text-sm sm:text-lg">
            ₹{product.price}
            <span className="text-cocoa/50 text-[9px] sm:text-xs font-sans font-normal ml-0.5">{product.unit}</span>
          </p>
          <button
            onClick={handleAdd}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-cocoa text-cream flex items-center justify-center group-hover:bg-saffron-deep transition-colors active:scale-90"
            aria-label={`Add ${product.name} to cart`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
}
