import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { locations } from "../data/products.js";

gsap.registerPlugin(ScrollTrigger);

export default function Locations() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-eb]", { y: 15, opacity: 0, duration: 0.4 })
        .from("[data-loc-title] [data-word]", { y: 50, opacity: 0, stagger: 0.06, duration: 0.6 }, "-=0.15")
        .from("[data-loc-sub]", { y: 15, opacity: 0, duration: 0.4 }, "-=0.25");

      gsap.utils.toArray("[data-loc-card]").forEach((el, i) => {
        gsap.from(el, {
          y: 50, opacity: 0, scale: 0.96, duration: 0.7, delay: i * 0.08,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="overflow-clip">
      <section
        className="pt-20 sm:pt-28 md:pt-36 pb-10 sm:pb-16 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg,#E9F5D6 0%, #FFE38C 100%)" }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <p data-eb className="font-handwritten text-lg sm:text-2xl md:text-3xl text-saffron-deep mb-1">visit us</p>
          <h1 data-loc-title className="font-display font-black text-cocoa text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.92]">
            <span data-word className="inline-block">Come</span>{" "}
            <span data-word className="inline-block italic text-rose-deep">say</span>{" "}
            <span data-word className="inline-block italic text-rose-deep">hi.</span>
          </h1>
          <p data-loc-sub className="mt-4 max-w-2xl mx-auto text-cocoa/75 text-sm sm:text-base md:text-lg">
            Three counters across Andhra & Telangana. Same hand-rolled sweets. Same warm hello.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto space-y-5 sm:space-y-8">
          {locations.map((loc, i) => (
            <article
              key={i}
              data-loc-card
              className={`rounded-2xl sm:rounded-3xl md:rounded-[40px] overflow-hidden grid md:grid-cols-2 gap-0 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
              style={{
                background: i === 0 ? "linear-gradient(180deg,#FFE38C,#FFD5D8)"
                  : i === 1 ? "linear-gradient(180deg,#FFD5D8,#E8D8FF)"
                  : "linear-gradient(180deg,#E9F5D6,#FFE38C)",
              }}
            >
              {/* Visual */}
              <div className="aspect-[4/3] sm:aspect-square md:aspect-auto md:min-h-[380px] flex items-center justify-center p-6 sm:p-8 relative">
                <ShopIllustration index={i} />
                <span className="absolute top-4 left-4 sm:top-6 sm:left-6 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider bg-cocoa text-cream">
                  {loc.tag}
                </span>
              </div>
              {/* Info */}
              <div className="p-5 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-cocoa/60 text-[10px] sm:text-xs uppercase tracking-widest font-semibold">
                  {loc.city}
                </p>
                <h2 className="mt-1 sm:mt-2 font-display font-black text-cocoa text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight">
                  {loc.name}
                </h2>
                <div className="mt-4 sm:mt-6 space-y-3 text-cocoa text-sm sm:text-base">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-cocoa text-cream text-[10px] flex items-center justify-center shrink-0">📍</span>
                    <p>{loc.address}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-cocoa text-cream text-[10px] flex items-center justify-center shrink-0">🕒</span>
                    <p>{loc.hours}</p>
                  </div>
                </div>
                <div className="mt-5 sm:mt-8 flex flex-wrap gap-2 sm:gap-3">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-saffron-deep transition-colors active:scale-95"
                  >
                    Get directions →
                  </a>
                  <a
                    href="tel:+919876543210"
                    className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-full border-2 border-cocoa text-cocoa font-semibold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-cocoa hover:text-cream transition-colors active:scale-95"
                  >
                    Call us
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ShopIllustration({ index }) {
  const colors = [
    { wall: "#3B1F1A", roof: "#FFD166", awning: "#E0345A" },
    { wall: "#3B1F1A", roof: "#FFB347", awning: "#A4C97A" },
    { wall: "#3B1F1A", roof: "#E8D8FF", awning: "#FF8AA0" },
  ];
  const c = colors[index % colors.length];
  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-[280px] sm:max-w-[360px]">
      <circle cx="240" cy="55" r="22" fill="#FFD166" opacity="0.6" />
      <rect x="50" y="100" width="200" height="160" fill="#FFF7EC" stroke={c.wall} strokeWidth="3" />
      <polygon points="40,100 260,100 230,70 70,70" fill={c.roof} stroke={c.wall} strokeWidth="3" />
      <rect x="50" y="125" width="200" height="18" fill={c.awning} />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={50 + i * 25} y="125" width="12" height="18" fill="#FFF7EC" opacity="0.7" />
      ))}
      <rect x="130" y="180" width="40" height="80" fill={c.wall} />
      <circle cx="160" cy="220" r="2" fill="#FFD166" />
      <rect x="70" y="155" width="40" height="40" fill="#E9F5D6" stroke={c.wall} strokeWidth="2" />
      <rect x="190" y="155" width="40" height="40" fill="#E9F5D6" stroke={c.wall} strokeWidth="2" />
      <rect x="100" y="80" width="100" height="20" fill="#FFF" stroke={c.wall} strokeWidth="2" rx="2" />
      <text x="150" y="94" textAnchor="middle" fontFamily="Fraunces" fontWeight="900" fontSize="11" fill={c.wall}>TASTE US</text>
      <g transform="translate(80,205)">
        <rect x="0" y="0" width="20" height="14" fill="#FFD166" rx="1" />
        <circle cx="10" cy="-3" r="2" fill="#E0345A" />
      </g>
      <g transform="translate(200,205)">
        <circle cx="10" cy="7" r="8" fill="#FFB347" />
        <circle cx="10" cy="7" r="3" fill="#FFF" opacity="0.4" />
      </g>
    </svg>
  );
}
