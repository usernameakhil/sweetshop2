import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products, stories, practices } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import Marquee from "../components/Marquee.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const root = useRef(null);
  const heroImgRef = useRef(null);
  const titleRef = useRef(null);
  const storyRef = useRef(null);
  const practicesRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {

      // ===== HERO ENTRANCE =====
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll("[data-word]");
        heroTl.from(words, { y: 60, opacity: 0, stagger: 0.06, duration: 0.7 });
      }
      heroTl
        .from("[data-hero-sub]", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
        .from("[data-hero-cta]", { y: 15, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.3")
        .from(heroImgRef.current, { scale: 0.7, opacity: 0, rotation: -6, duration: 1, ease: "elastic.out(1,0.7)" }, "-=0.6")
        .from("[data-hero-sticker]", { scale: 0, rotation: -30, opacity: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.08 }, "-=0.5");

      // Floating stickers
      gsap.to("[data-float-1]", { y: -10, rotation: 5, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to("[data-float-2]", { y: -14, rotation: -6, duration: 3.5, yoyo: true, repeat: -1, ease: "sine.inOut" });

      // ===== SCROLL REVEALS =====
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
        });
      });

      gsap.utils.toArray("[data-reveal-heading]").forEach((el) => {
        gsap.from(el, {
          y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Product cards stagger with scroll
      const cards = root.current.querySelectorAll("[data-product-card]");
      if (cards.length) {
        gsap.from(cards, {
          y: 50, opacity: 0, scale: 0.95, stagger: 0.06, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: "[data-products-grid]", start: "top 85%" },
        });
      }

      // Story cards — mobile: simple stagger; desktop: horizontal pin
      mm.add("(min-width: 768px)", () => {
        const storyTrack = storyRef.current?.querySelector("[data-story-track]");
        if (storyTrack) {
          const totalWidth = storyTrack.scrollWidth - window.innerWidth + 80;
          gsap.to(storyTrack, {
            x: -totalWidth, ease: "none",
            scrollTrigger: {
              trigger: storyRef.current, start: "top top", end: () => `+=${totalWidth}`,
              scrub: 1, pin: true,
            },
          });
        }
      });
      mm.add("(max-width: 767px)", () => {
        const storyCards = storyRef.current?.querySelectorAll("[data-story-card]");
        if (storyCards) {
          storyCards.forEach((card, i) => {
            gsap.from(card, {
              x: i % 2 === 0 ? -50 : 50, opacity: 0, rotation: i % 2 === 0 ? -3 : 3,
              duration: 0.7, ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 90%" },
            });
          });
        }
      });

      // Practices
      const practiceCards = root.current.querySelectorAll("[data-practice-card]");
      if (practiceCards.length) {
        gsap.from(practiceCards, {
          y: 40, opacity: 0, scale: 0.92, stagger: 0.06, duration: 0.6, ease: "back.out(1.3)",
          scrollTrigger: { trigger: practicesRef.current, start: "top 85%" },
        });
      }

      // Visit cards
      gsap.utils.toArray("[data-visit-card]").forEach((el, i) => {
        gsap.from(el, {
          y: 50, opacity: 0, scale: 0.9, duration: 0.7, delay: i * 0.08, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      // Parallax hero image
      gsap.to(heroImgRef.current, {
        yPercent: -8, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=500", scrub: true },
      });

      // People section reveal
      gsap.from("[data-people-img]", {
        x: -60, opacity: 0, rotation: -5, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: "[data-people-section]", start: "top 80%" },
      });
      gsap.from("[data-people-text]", {
        y: 40, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: "[data-people-section]", start: "top 75%" },
      });

      ScrollTrigger.refresh();
    }, root);

    return () => { ctx.revert(); mm.revert(); };
  }, []);

  const featured = products.slice(0, 6);

  return (
    <div ref={root} className="overflow-clip">
      {/* ===== HERO ===== */}
      <section
        className="relative pt-20 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-10 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #FFE38C 0%, #FFD5D8 60%, #FFF7EC 100%)" }}
      >
        <div className="absolute -top-16 -left-16 w-48 sm:w-72 h-48 sm:h-72 bg-rose/40 rounded-full blur-3xl" />
        <div className="absolute top-32 -right-16 w-56 sm:w-80 h-56 sm:h-80 bg-mango/40 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <p data-hero-sub className="font-handwritten text-xl sm:text-2xl md:text-3xl text-saffron-deep mb-2">
              from guntur, with love
            </p>
            <h1
              ref={titleRef}
              className="font-display font-black text-cocoa leading-[0.92] text-[32px] sm:text-5xl md:text-6xl lg:text-[96px] tracking-tight"
            >
              <span data-word className="inline-block">Sweetness</span>{" "}
              <span data-word className="inline-block">made</span>{" "}
              <span data-word className="inline-block italic text-saffron-deep">slowly,</span>
              <br className="hidden sm:block" />
              <span data-word className="inline-block">served</span>{" "}
              <span data-word className="inline-block">with</span>{" "}
              <span data-word className="inline-block italic text-rose-deep">joy.</span>
            </h1>
            <p data-hero-sub className="mt-4 sm:mt-6 max-w-2xl mx-auto text-cocoa/80 text-sm sm:text-base md:text-lg leading-relaxed">
              Three generations of recipes from Andhra Pradesh — laddus rolled by hand, cakes finished with rose, halwa simmered in pure ghee.
            </p>

            <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                data-hero-cta
                to="/shop"
                className="w-full sm:w-auto px-6 py-3 sm:py-3.5 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-xs sm:text-sm hover:bg-saffron-deep transition-colors text-center active:scale-95"
              >
                Shop the sweets
              </Link>
              <Link
                data-hero-cta
                to="/story"
                className="w-full sm:w-auto px-6 py-3 sm:py-3.5 rounded-full border-2 border-cocoa text-cocoa font-semibold uppercase tracking-wider text-xs sm:text-sm hover:bg-cocoa hover:text-cream transition-colors text-center active:scale-95"
              >
                Our story →
              </Link>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative mt-8 sm:mt-12 md:mt-16 mx-auto max-w-xl md:max-w-3xl">
            <div
              ref={heroImgRef}
              className="aspect-[4/3] sm:aspect-[5/4] blob-shape overflow-hidden mx-auto shadow-2xl"
            >
              <img
                src="images/hero-spread.jpg"
                alt="Indian sweets and cakes from Taste Us bakery"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>

            {/* Stickers */}
            <div data-hero-sticker data-float-1 className="sticker absolute -top-2 -left-1 sm:-left-6 rotate-[-12deg]">
              <svg viewBox="0 0 140 140" className="w-16 sm:w-24 md:w-32">
                <g>
                  {Array.from({ length: 12 }).map((_, i) => (
                    <ellipse key={i} cx="70" cy="70" rx="22" ry="60" fill="#FFD166" transform={`rotate(${(i * 360) / 12} 70 70)`} opacity="0.95" />
                  ))}
                  <circle cx="70" cy="70" r="34" fill="#FFD166" />
                  <text x="70" y="65" textAnchor="middle" fontFamily="Fraunces" fontWeight="900" fontSize="13" fill="#3B1F1A">SINCE</text>
                  <text x="70" y="82" textAnchor="middle" fontFamily="Fraunces" fontWeight="900" fontSize="20" fill="#3B1F1A">1998</text>
                </g>
              </svg>
            </div>

            <div data-hero-sticker data-float-2 className="sticker absolute -bottom-1 -right-1 sm:-right-4 rotate-[6deg]">
              <div className="bg-rose-deep text-white font-display font-black text-[10px] sm:text-sm px-3 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl shadow-lg rotate-[-4deg]">
                ✦ Hand-rolled today
              </div>
            </div>

            <div data-hero-sticker className="sticker absolute top-1/4 -right-1 sm:-right-8 hidden sm:block">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-cocoa text-cream flex items-center justify-center font-display font-black text-[9px] md:text-xs text-center leading-tight">
                100%<br />ghee
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <Marquee
        bg="bg-cocoa"
        color="text-cream"
        items={["Pure cow ghee", "Hand-rolled", "Atreyapuram pootharekulu", "Guntur red chilli", "Rolled by amma's hands", "Eggless options", "Same-day delivery in AP"]}
      />

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <p data-reveal className="font-handwritten text-xl sm:text-2xl text-saffron-deep mb-1">our shelf</p>
              <h2 data-reveal-heading className="font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
                The sweet things<br />
                <span className="italic text-rose-deep">people come back for.</span>
              </h2>
            </div>
            <Link
              data-reveal
              to="/shop"
              className="self-start px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-saffron-deep transition-colors active:scale-95"
            >
              View all →
            </Link>
          </div>

          <div data-products-grid className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-7">
            {featured.map((p, i) => (
              <ProductCard product={p} index={i} key={p.id} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== STORY ===== */}
      <section ref={storyRef} className="bg-cream-dark/40 overflow-hidden">
        <div className="px-4 sm:px-6 lg:px-10 pt-12 sm:pt-20 pb-6 sm:pb-10 max-w-7xl mx-auto">
          <p data-reveal className="font-handwritten text-xl sm:text-2xl text-rose-deep mb-1">our story</p>
          <h2 data-reveal-heading className="font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl lg:text-6xl">
            A small kitchen.<br />
            <span className="italic">A very loud heart.</span>
          </h2>
        </div>

        <div className="relative w-full pb-12 sm:pb-20 md:h-[80vh] md:flex md:items-center">
          <div data-story-track className="flex flex-col md:flex-row gap-4 sm:gap-6 md:gap-10 px-4 sm:px-6 lg:px-10 md:pl-[10vw] md:w-max">
            {stories.map((s, i) => (
              <div
                data-story-card
                key={i}
                className={`rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 md:w-[75vw] md:max-w-[600px] flex-shrink-0 bg-gradient-to-br ${s.color} shadow-md`}
              >
                <p className="font-handwritten text-2xl sm:text-3xl text-cocoa/60 mb-2 sm:mb-4">0{i + 1}</p>
                <h3 className="font-display font-black text-xl sm:text-3xl md:text-4xl text-cocoa leading-tight mb-3 sm:mb-6">
                  {s.title}
                </h3>
                <p className="text-cocoa/80 text-sm sm:text-base md:text-lg leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PEOPLE x PLANET ===== */}
      <section data-people-section className="px-4 sm:px-6 lg:px-10 py-14 sm:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div data-people-img className="relative">
            <div className="aspect-square rounded-3xl sm:rounded-[40px] overflow-hidden bg-gradient-to-br from-saffron via-mango to-rose flex items-center justify-center">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  <radialGradient id="ladduGradHero" cx="35%" cy="30%" r="80%">
                    <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#E07B00" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="220" r="130" fill="url(#ladduGradHero)" />
                {Array.from({ length: 60 }).map((_, i) => {
                  const a = (i * 360) / 60;
                  const r = 70 + (i % 7) * 8;
                  const x = 200 + Math.cos((a * Math.PI) / 180) * r;
                  const y = 220 + Math.sin((a * Math.PI) / 180) * r;
                  return <circle key={i} cx={x} cy={y} r="6" fill="#E07B00" opacity="0.85" />;
                })}
                <ellipse cx="170" cy="170" rx="20" ry="10" fill="#fff" opacity="0.5" />
              </svg>
            </div>
            <div className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-8 float-slow">
              <Daisy text={["MADE", "WITH", "GHEE"]} />
            </div>
          </div>

          <div data-people-text>
            <h2 data-reveal-heading className="font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl leading-tight">
              Sweets that <br />
              <span className="italic text-saffron-deep">don't cut corners.</span>
            </h2>
            <p className="mt-4 sm:mt-6 text-cocoa/80 text-sm sm:text-base md:text-lg leading-relaxed">
              We churn our own ghee from A2 milk. We refuse palm oil. We pay our 38-strong, women-led kitchen above the Guntur fair wage. None of this makes our laddus cheaper — but it makes them taste like home.
            </p>
            <p className="mt-3 sm:mt-4 text-cocoa/80 text-sm sm:text-base md:text-lg leading-relaxed">
              Every order travels in plastic-free, reusable boxes. Same-day Guntur deliveries go out on our little electric scooters.
            </p>
            <Link
              to="/story"
              className="inline-block mt-5 sm:mt-8 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full border-2 border-cocoa text-cocoa font-semibold uppercase tracking-wider text-xs sm:text-sm hover:bg-cocoa hover:text-cream transition-colors active:scale-95"
            >
              Read our journey →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PRACTICES ===== */}
      <section ref={practicesRef} className="px-4 sm:px-6 lg:px-10 pb-14 sm:pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 data-reveal-heading className="text-center font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 sm:mb-14">
            Six promises we keep<br />
            <span className="italic">in every box.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {practices.map((p, i) => (
              <div
                key={i}
                data-practice-card
                className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-cocoa/5 shadow-sm flex flex-col"
                style={{
                  background:
                    i % 3 === 0 ? "linear-gradient(180deg,#FFF7EC,#FFE0C2)"
                    : i % 3 === 1 ? "linear-gradient(180deg,#FFF7EC,#FFD5D8)"
                    : "linear-gradient(180deg,#FFF7EC,#E9F5D6)",
                }}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cocoa text-cream flex items-center justify-center font-display font-black text-sm sm:text-base mb-3 sm:mb-5">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-2xl text-cocoa mb-1 sm:mb-2">{p.title}</h3>
                <p className="text-cocoa/70 text-xs sm:text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VISIT US TEASER ===== */}
      <section className="px-4 sm:px-6 lg:px-10 pb-14 sm:pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 data-reveal-heading className="text-center font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 sm:mb-12">
            Visit us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {[
              { city: "Guntur", name: "Brodipet Flagship", color: "from-rose to-mango" },
              { city: "Vijayawada", name: "MG Road Boutique", color: "from-mango to-saffron" },
              { city: "Hyderabad", name: "Jubilee Hills Counter", color: "from-lavender to-rose" },
            ].map((l, i) => (
              <Link
                key={i}
                data-visit-card
                to="/locations"
                className={`group rounded-2xl sm:rounded-3xl aspect-[5/4] sm:aspect-[4/5] p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-br ${l.color} relative overflow-hidden active:scale-[0.98] transition-transform`}
              >
                <p className="text-cocoa/60 text-[10px] sm:text-xs uppercase tracking-widest font-semibold">
                  {l.city}
                </p>
                <h3 className="font-display font-black text-cocoa text-xl sm:text-3xl md:text-4xl leading-tight">
                  {l.name}
                </h3>
                <span className="self-start px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border-2 border-cocoa text-cocoa text-[10px] sm:text-xs uppercase tracking-widest font-semibold group-hover:bg-cocoa group-hover:text-cream transition-colors">
                  See details
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Daisy({ text }) {
  return (
    <svg viewBox="0 0 200 200" className="w-20 sm:w-32 md:w-40">
      <g>
        {Array.from({ length: 8 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="100" rx="32" ry="80" fill="#FFD166" transform={`rotate(${(i * 360) / 8} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="55" fill="#FFD166" />
        {text.map((t, i) => (
          <text key={i} x="100" y={88 + i * 14} textAnchor="middle" fontFamily="Fraunces" fontWeight="900" fontSize="14" fill="#3B1F1A">
            {t}
          </text>
        ))}
      </g>
    </svg>
  );
}
