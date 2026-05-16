import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const root = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", topic: "Order enquiry", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-eb]", { y: 15, opacity: 0, duration: 0.3 })
        .from("[data-c-title] [data-word]", { y: 40, opacity: 0, stagger: 0.05, duration: 0.5 }, "-=0.1")
        .from("[data-c-sub]", { y: 15, opacity: 0, duration: 0.4 }, "-=0.25");

      gsap.from("[data-c-form]", {
        y: 30, opacity: 0, duration: 0.6,
        scrollTrigger: { trigger: "[data-c-form]", start: "top 90%" },
      });

      gsap.utils.toArray("[data-c-side-card]").forEach((el, i) => {
        gsap.from(el, {
          y: 30, opacity: 0, scale: 0.96, duration: 0.5, delay: i * 0.08,
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });

      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", topic: "Order enquiry", message: "" });
    setTimeout(() => setSent(false), 4500);
  };

  const inputCls =
    "w-full bg-cream-dark/40 border border-cocoa/10 rounded-xl sm:rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 text-cocoa placeholder:text-cocoa/40 outline-none focus:border-cocoa transition-colors text-sm sm:text-base";

  return (
    <div ref={root} className="overflow-clip">
      <section
        className="pt-20 sm:pt-28 md:pt-36 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg,#E8D8FF 0%, #FFD5D8 100%)" }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <p data-eb className="font-handwritten text-lg sm:text-2xl md:text-3xl text-saffron-deep mb-1">say hello</p>
          <h1 data-c-title className="font-display font-black text-cocoa text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-[0.92]">
            <span data-word className="inline-block">Bulk</span>{" "}
            <span data-word className="inline-block">orders,</span>{" "}
            <span data-word className="inline-block italic text-rose-deep">festival</span>{" "}
            <span data-word className="inline-block italic text-rose-deep">boxes,</span>{" "}
            <span data-word className="inline-block">or</span>{" "}
            <span data-word className="inline-block">just</span>{" "}
            <span data-word className="inline-block">to</span>{" "}
            <span data-word className="inline-block">chat.</span>
          </h1>
          <p data-c-sub className="mt-4 max-w-2xl mx-auto text-cocoa/75 text-sm sm:text-base md:text-lg">
            We reply within 4 hours, every day except Diwali (we're eating).
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-10 py-8 sm:py-12 md:py-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-6 sm:gap-8 lg:gap-10">
          {/* Form */}
          <form data-c-form onSubmit={submit} className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-8 md:p-10 border border-cocoa/10 space-y-4 sm:space-y-5">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-bold text-cocoa/60 mb-1.5 sm:mb-2">Your name</label>
                <input className={inputCls} placeholder="Lakshmi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-bold text-cocoa/60 mb-1.5 sm:mb-2">Email</label>
                <input type="email" className={inputCls} placeholder="you@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-bold text-cocoa/60 mb-1.5 sm:mb-2">Topic</label>
              <select className={inputCls + " cursor-pointer"} value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                <option>Order enquiry</option>
                <option>Bulk / Wedding orders</option>
                <option>Festival hampers</option>
                <option>Wholesale partnership</option>
                <option>Just saying hi</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] sm:text-xs uppercase tracking-widest font-bold text-cocoa/60 mb-1.5 sm:mb-2">Message</label>
              <textarea rows="5" className={inputCls} placeholder="Tell us how sweet we can be..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 sm:py-3.5 rounded-full bg-cocoa text-cream font-semibold uppercase tracking-wider text-xs sm:text-sm hover:bg-saffron-deep transition-colors active:scale-95"
            >
              Send message →
            </button>
            {sent && (
              <p className="text-sm text-saffron-deep font-semibold">
                Got it! We'll reply within 4 hours. ✨
              </p>
            )}
          </form>

          {/* Side info */}
          <aside className="space-y-3 sm:space-y-5">
            <div data-c-side-card className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-gradient-to-br from-mango/40 to-rose/40 border border-cocoa/10">
              <h3 className="font-display font-black text-cocoa text-lg sm:text-2xl mb-3 sm:mb-4">Reach us directly</h3>
              <ul className="space-y-2.5 sm:space-y-3 text-cocoa">
                {[
                  { emoji: "📞", text: "+91 98765 43210", href: "tel:+919876543210" },
                  { emoji: "✉️", text: "hello@tasteus.in", href: "mailto:hello@tasteus.in" },
                  { emoji: "💬", text: "WhatsApp us", href: "#" },
                ].map((c, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-cocoa text-cream text-xs flex items-center justify-center">{c.emoji}</span>
                    <a href={c.href} className="link-underline font-medium text-sm sm:text-base">{c.text}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div data-c-side-card className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-cocoa text-cream">
              <h3 className="font-display font-black text-lg sm:text-2xl mb-2">Wedding & festival orders</h3>
              <p className="text-cream/75 text-xs sm:text-sm leading-relaxed">
                Planning a wedding, Sankranti box drop, or Diwali corporate gifting? We need 5 days of head start. Email{" "}
                <a className="underline" href="mailto:bulk@tasteus.in">bulk@tasteus.in</a> with the date.
              </p>
            </div>

            <div data-c-side-card className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-gradient-to-br from-mint to-saffron/40">
              <p className="font-handwritten text-2xl sm:text-3xl text-cocoa">amma's promise</p>
              <p className="mt-1.5 sm:mt-2 text-cocoa/75 text-xs sm:text-sm leading-relaxed">
                If anything in your box doesn't taste like home — we'll replace it, no questions, no slips. Just send a photo on WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
