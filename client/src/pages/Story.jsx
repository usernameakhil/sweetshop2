import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: "1998", title: "A small kitchen in Brodipet", body: "Lakshmi garu starts hand-rolling laddus from her home kitchen in Brodipet, Guntur. The first 50 laddus sell out by 11 AM. The neighbours ask for more. The kitchen never closes again.", color: "from-mango to-rose" },
  { year: "2007", title: "Our first proper shop", body: "We open a tiny 200 sq ft counter on Brodipet Main Road. Three steel shelves, two glass jars, one copper kadhai. The pootharekulu travel up from Atreyapuram every Tuesday.", color: "from-rose to-lavender" },
  { year: "2015", title: "The cake experiment", body: "Lakshmi garu's son returns from Paris with a pastry diploma — and a wild idea. Pista rose cake. Mango mastani. Pootharekulu cheesecake. The aunties are skeptical. The aunties come back for seconds.", color: "from-lavender to-mint" },
  { year: "2020", title: "Same-day delivery, electric", body: "We swap our delivery scooters for electric ones. Free same-day delivery launches across Guntur. Then Tenali. Then Vijayawada. The boxes go plastic-free.", color: "from-mint to-mango" },
  { year: "Today", title: "Three cities, one recipe book", body: "Three flagship shops. 38 women in our kitchen. One ten-thousand-page handwritten recipe book that still settles every argument. Same ghee, same hands, same Guntur.", color: "from-saffron to-rose-deep" },
];

export default function Story() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-st-eyebrow]", { y: 15, opacity: 0, duration: 0.4 })
        .from("[data-st-title] [data-word]", { y: 50, opacity: 0, stagger: 0.06, duration: 0.6 }, "-=0.15")
        .from("[data-st-sub]", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3");

      // Timeline items — mobile: slide up; desktop: alternate left/right
      gsap.utils.toArray("[data-tl-item]").forEach((el, i) => {
        const isDesktop = window.innerWidth >= 768;
        gsap.from(el, {
          x: isDesktop ? (i % 2 === 0 ? -50 : 50) : 0,
          y: isDesktop ? 0 : 40,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Animated center line
      const line = root.current.querySelector("[data-tl-line]");
      const wrap = root.current.querySelector("[data-tl-wrap]");
      if (line && wrap) {
        gsap.fromTo(line,
          { scaleY: 0, transformOrigin: "top" },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 80%", scrub: true } }
        );
      }

      // Mobile left-side line
      const mobileLine = root.current.querySelector("[data-tl-line-mobile]");
      if (mobileLine && wrap) {
        gsap.fromTo(mobileLine,
          { scaleY: 0, transformOrigin: "top" },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 80%", scrub: true } }
        );
      }

      // Quote words
      gsap.from("[data-quote-word]", {
        y: 40, opacity: 0, stagger: 0.03, duration: 0.5,
        scrollTrigger: { trigger: "[data-quote]", start: "top 80%" },
      });

      // Value cards
      gsap.utils.toArray("[data-value-card]").forEach((el, i) => {
        gsap.from(el, {
          y: 40, opacity: 0, scale: 0.94, duration: 0.6, delay: i * 0.06,
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="overflow-clip">
      {/* Hero */}
      <section
        className="pt-20 sm:pt-28 md:pt-36 pb-10 sm:pb-16 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg,#FFD5D8 0%, #E8D8FF 60%, #FFF7EC 100%)" }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <p data-st-eyebrow className="font-handwritten text-lg sm:text-2xl md:text-3xl text-saffron-deep mb-1">
            our story
          </p>
          <h1 data-st-title className="font-display font-black text-cocoa text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.92]">
            <span data-word className="inline-block">Three</span>{" "}
            <span data-word className="inline-block">generations.</span><br />
            <span data-word className="inline-block">One</span>{" "}
            <span data-word className="inline-block italic text-rose-deep">copper</span>{" "}
            <span data-word className="inline-block italic text-rose-deep">kadhai.</span>
          </h1>
          <p data-st-sub className="mt-4 sm:mt-6 max-w-2xl mx-auto text-cocoa/75 text-sm sm:text-base md:text-lg">
            Twenty-six years of slow simmer, hand rolls, and Lakshmi garu's notebook.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section data-tl-wrap className="px-4 sm:px-6 lg:px-10 py-10 sm:py-16 md:py-20 relative">
        <div className="max-w-5xl mx-auto relative">
          {/* Center line — desktop */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] bg-cocoa/10 rounded-full">
            <div data-tl-line className="absolute inset-0 bg-cocoa rounded-full" />
          </div>

          {/* Left line — mobile */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-cocoa/10 rounded-full">
            <div data-tl-line-mobile className="absolute inset-0 bg-cocoa/60 rounded-full" />
          </div>

          <ul className="space-y-8 sm:space-y-14 md:space-y-24">
            {timeline.map((t, i) => {
              const left = i % 2 === 0;
              return (
                <li
                  key={t.year}
                  data-tl-item
                  className="relative md:grid md:grid-cols-2 md:gap-10 items-center pl-10 md:pl-0"
                >
                  {/* Dot — mobile */}
                  <span className="md:hidden absolute left-[11px] top-2 w-3 h-3 rounded-full bg-cocoa ring-2 ring-cream z-10" />
                  {/* Dot — desktop */}
                  <span className="hidden md:block absolute left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full bg-cocoa ring-4 ring-cream z-10" />

                  <div className={`${left ? "md:order-1 md:text-right md:pr-10" : "md:order-2 md:text-left md:pl-10"}`}>
                    <p className="font-display font-black text-saffron-deep text-3xl sm:text-5xl md:text-6xl leading-none">
                      {t.year}
                    </p>
                  </div>
                  <div className={`mt-2 md:mt-0 ${left ? "md:order-2 md:pl-10" : "md:order-1 md:pr-10"}`}>
                    <div className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 bg-gradient-to-br ${t.color}`}>
                      <h3 className="font-display font-bold text-lg sm:text-2xl md:text-3xl text-cocoa leading-tight">
                        {t.title}
                      </h3>
                      <p className="mt-2 sm:mt-3 text-cocoa/80 text-sm sm:text-base leading-relaxed">{t.body}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Big quote */}
      <section data-quote className="bg-cocoa text-cream px-4 sm:px-6 lg:px-10 py-14 sm:py-20 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          <svg width="40" height="28" viewBox="0 0 56 40" className="mx-auto mb-5 sm:mb-8 text-mango">
            <path d="M0 24c0-13 8-22 22-24v8C12 10 8 16 8 22h6v18H0V24zm32 0c0-13 8-22 22-24v8c-10 2-14 8-14 14h6v18H32V24z" fill="currentColor" />
          </svg>
          <p className="font-display font-bold text-xl sm:text-3xl md:text-5xl lg:text-6xl leading-[1.15]">
            {"You don't rush a laddu. You don't rush a child. You don't rush a festival. Some things just need their time."
              .split(" ")
              .map((w, i) => (
                <span key={i} data-quote-word className="inline-block mr-1.5 sm:mr-2.5">
                  {w}
                </span>
              ))}
          </p>
          <p className="mt-6 sm:mt-10 font-handwritten text-xl sm:text-3xl text-mango">— Lakshmi garu, founder</p>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 sm:px-6 lg:px-10 py-14 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
          {[
            { t: "38 hands", s: "Our women-led kitchen rolls every laddu by hand. No machines, no shortcuts." },
            { t: "1 notebook", s: "Lakshmi garu's recipe book is consulted before every new batch — and every old one." },
            { t: "0 palm oil", s: "Pure cow ghee from A2 milk, sourced within 40km. That's the deal." },
          ].map((v, i) => (
            <div
              key={i}
              data-value-card
              className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 bg-gradient-to-br from-cream to-rose/30 border border-cocoa/8"
            >
              <p className="font-display font-black text-cocoa text-4xl sm:text-5xl md:text-6xl">{v.t}</p>
              <p className="mt-2 sm:mt-4 text-cocoa/75 text-sm sm:text-base leading-relaxed">{v.s}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
